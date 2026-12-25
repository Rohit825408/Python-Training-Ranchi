import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { Reflector } from "@nestjs/core";
import { JwtService } from "@nestjs/jwt";
import { IS_PUBLIC_KEY } from "../decorators/public.decorator";
import type { AuthUser } from "../interfaces/auth-user.interface";
import { PrismaService } from "../../database/prisma.service";
import type { JwtPayload } from "../../auth/interfaces/jwt-payload.interface";
import { ADMIN_USER_PUBLIC_SELECT } from "../../admin-users/admin-user.select";

interface AuthenticatedRequest {
  headers: { authorization?: string | string[] };
  user?: AuthUser;
}

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    private readonly prisma: PrismaService,
    private readonly reflector: Reflector,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (isPublic) return true;

    const request = context
      .switchToHttp()
      .getRequest<AuthenticatedRequest>();
    const rawHeader = request.headers.authorization;
    const header = Array.isArray(rawHeader) ? rawHeader[0] : rawHeader;
    const [scheme, token] = (header ?? "").split(" ");

    if (scheme !== "Bearer" || !token) {
      throw new UnauthorizedException("Authentication required.");
    }

    try {
      const payload = await this.jwtService.verifyAsync<JwtPayload>(token, {
        secret: this.configService.getOrThrow<string>("JWT_ACCESS_SECRET"),
      });
      if (payload.type !== "access") {
        throw new UnauthorizedException("Invalid access token.");
      }

      const user = await this.prisma.adminUser.findUnique({
        where: { id: payload.sub },
        select: ADMIN_USER_PUBLIC_SELECT,
      });

      if (!user || !user.isActive) {
        throw new UnauthorizedException(
          "Your admin account is inactive or no longer exists.",
        );
      }

      request.user = user;
      return true;
    } catch (error) {
      if (error instanceof UnauthorizedException) throw error;
      throw new UnauthorizedException("Invalid or expired access token.");
    }
  }
}
