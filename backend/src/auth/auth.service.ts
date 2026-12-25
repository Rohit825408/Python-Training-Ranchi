import {
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { JwtService } from "@nestjs/jwt";
import type { AdminUser } from "@prisma/client";
import * as bcrypt from "bcryptjs";
import { createHash, randomUUID, timingSafeEqual } from "crypto";
import type { SignOptions } from "jsonwebtoken";
import { ADMIN_USER_PUBLIC_SELECT } from "../admin-users/admin-user.select";
import type { PublicAdminUser } from "../admin-users/admin-user.select";
import { PrismaService } from "../database/prisma.service";
import type { RefreshTokenDto } from "./dto/refresh-token.dto";
import type { LoginDto } from "./dto/login.dto";
import type { JwtPayload } from "./interfaces/jwt-payload.interface";

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  tokenType: "Bearer";
}

export type AuthResponse = AuthTokens & { user: PublicAdminUser };

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  private hashToken(token: string): string {
    return createHash("sha256").update(token).digest("hex");
  }

  private tokenMatches(token: string, storedHash: string): boolean {
    const candidate = Buffer.from(this.hashToken(token));
    const stored = Buffer.from(storedHash);
    return (
      candidate.length === stored.length && timingSafeEqual(candidate, stored)
    );
  }

  private async createTokens(
    user: Pick<AdminUser, "id" | "email" | "role">,
  ): Promise<AuthTokens> {
    const accessSecret =
      this.configService.getOrThrow<string>("JWT_ACCESS_SECRET");
    const refreshSecret = this.configService.getOrThrow<string>(
      "JWT_REFRESH_SECRET",
    );
    const accessExpiresIn = this.configService.get<string>(
      "JWT_ACCESS_EXPIRES_IN",
      "15m",
    ) as SignOptions["expiresIn"];
    const refreshExpiresIn = this.configService.get<string>(
      "JWT_REFRESH_EXPIRES_IN",
      "7d",
    ) as SignOptions["expiresIn"];

    const basePayload = {
      sub: user.id,
      email: user.email,
      role: user.role,
    };

    const [accessToken, refreshToken] = await Promise.all([
      this.jwtService.signAsync(
        { ...basePayload, type: "access" } satisfies JwtPayload,
        { secret: accessSecret, expiresIn: accessExpiresIn },
      ),
      this.jwtService.signAsync(
        { ...basePayload, type: "refresh", jti: randomUUID() } satisfies JwtPayload,
        { secret: refreshSecret, expiresIn: refreshExpiresIn },
      ),
    ]);

    return { accessToken, refreshToken, tokenType: "Bearer" };
  }

  async login(dto: LoginDto): Promise<AuthResponse> {
    const email = dto.email.trim().toLowerCase();
    const user = await this.prisma.adminUser.findUnique({ where: { email } });

    if (!user || !user.isActive) {
      throw new UnauthorizedException("Invalid email or password.");
    }

    const passwordMatches = await bcrypt.compare(
      dto.password,
      user.passwordHash,
    );
    if (!passwordMatches) {
      throw new UnauthorizedException("Invalid email or password.");
    }

    const tokens = await this.createTokens(user);
    const hashedRefreshToken = this.hashToken(tokens.refreshToken);

    const publicUser = await this.prisma.adminUser.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date(), hashedRefreshToken },
      select: ADMIN_USER_PUBLIC_SELECT,
    });

    return { user: publicUser, ...tokens };
  }

  async refresh(dto: RefreshTokenDto): Promise<AuthResponse> {
    let payload: JwtPayload;
    try {
      payload = await this.jwtService.verifyAsync<JwtPayload>(
        dto.refreshToken,
        { secret: this.configService.getOrThrow<string>("JWT_REFRESH_SECRET") },
      );
    } catch {
      throw new UnauthorizedException("Invalid or expired refresh token.");
    }

    if (payload.type !== "refresh") {
      throw new UnauthorizedException("Invalid refresh token.");
    }

    const user = await this.prisma.adminUser.findUnique({
      where: { id: payload.sub },
    });

    if (!user || !user.isActive || !user.hashedRefreshToken) {
      throw new UnauthorizedException("Invalid or expired refresh token.");
    }

    if (!this.tokenMatches(dto.refreshToken, user.hashedRefreshToken)) {
      throw new UnauthorizedException("Invalid or expired refresh token.");
    }

    const tokens = await this.createTokens(user);
    const hashedRefreshToken = this.hashToken(tokens.refreshToken);

    const publicUser = await this.prisma.adminUser.update({
      where: { id: user.id },
      data: { hashedRefreshToken },
      select: ADMIN_USER_PUBLIC_SELECT,
    });

    return { user: publicUser, ...tokens };
  }

  async logout(userId: string): Promise<{ message: string }> {
    await this.prisma.adminUser.updateMany({
      where: { id: userId },
      data: { hashedRefreshToken: null },
    });
    return { message: "Logged out successfully." };
  }

  async me(userId: string): Promise<PublicAdminUser> {
    const user = await this.prisma.adminUser.findUnique({
      where: { id: userId },
      select: ADMIN_USER_PUBLIC_SELECT,
    });

    if (!user || !user.isActive) {
      throw new UnauthorizedException(
        "Your admin account is inactive or no longer exists.",
      );
    }

    return user;
  }
}
