"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const jwt_1 = require("@nestjs/jwt");
const bcrypt = __importStar(require("bcryptjs"));
const crypto_1 = require("crypto");
const admin_user_select_1 = require("../admin-users/admin-user.select");
const prisma_service_1 = require("../database/prisma.service");
let AuthService = class AuthService {
    constructor(prisma, jwtService, configService) {
        this.prisma = prisma;
        this.jwtService = jwtService;
        this.configService = configService;
    }
    hashToken(token) {
        return (0, crypto_1.createHash)("sha256").update(token).digest("hex");
    }
    tokenMatches(token, storedHash) {
        const candidate = Buffer.from(this.hashToken(token));
        const stored = Buffer.from(storedHash);
        return (candidate.length === stored.length && (0, crypto_1.timingSafeEqual)(candidate, stored));
    }
    async createTokens(user) {
        const accessSecret = this.configService.getOrThrow("JWT_ACCESS_SECRET");
        const refreshSecret = this.configService.getOrThrow("JWT_REFRESH_SECRET");
        const accessExpiresIn = this.configService.get("JWT_ACCESS_EXPIRES_IN", "15m");
        const refreshExpiresIn = this.configService.get("JWT_REFRESH_EXPIRES_IN", "7d");
        const basePayload = {
            sub: user.id,
            email: user.email,
            role: user.role,
        };
        const [accessToken, refreshToken] = await Promise.all([
            this.jwtService.signAsync({ ...basePayload, type: "access" }, { secret: accessSecret, expiresIn: accessExpiresIn }),
            this.jwtService.signAsync({ ...basePayload, type: "refresh", jti: (0, crypto_1.randomUUID)() }, { secret: refreshSecret, expiresIn: refreshExpiresIn }),
        ]);
        return { accessToken, refreshToken, tokenType: "Bearer" };
    }
    async login(dto) {
        const email = dto.email.trim().toLowerCase();
        const user = await this.prisma.adminUser.findUnique({ where: { email } });
        if (!user || !user.isActive) {
            throw new common_1.UnauthorizedException("Invalid email or password.");
        }
        const passwordMatches = await bcrypt.compare(dto.password, user.passwordHash);
        if (!passwordMatches) {
            throw new common_1.UnauthorizedException("Invalid email or password.");
        }
        const tokens = await this.createTokens(user);
        const hashedRefreshToken = this.hashToken(tokens.refreshToken);
        const publicUser = await this.prisma.adminUser.update({
            where: { id: user.id },
            data: { lastLoginAt: new Date(), hashedRefreshToken },
            select: admin_user_select_1.ADMIN_USER_PUBLIC_SELECT,
        });
        return { user: publicUser, ...tokens };
    }
    async refresh(dto) {
        let payload;
        try {
            payload = await this.jwtService.verifyAsync(dto.refreshToken, { secret: this.configService.getOrThrow("JWT_REFRESH_SECRET") });
        }
        catch {
            throw new common_1.UnauthorizedException("Invalid or expired refresh token.");
        }
        if (payload.type !== "refresh") {
            throw new common_1.UnauthorizedException("Invalid refresh token.");
        }
        const user = await this.prisma.adminUser.findUnique({
            where: { id: payload.sub },
        });
        if (!user || !user.isActive || !user.hashedRefreshToken) {
            throw new common_1.UnauthorizedException("Invalid or expired refresh token.");
        }
        if (!this.tokenMatches(dto.refreshToken, user.hashedRefreshToken)) {
            throw new common_1.UnauthorizedException("Invalid or expired refresh token.");
        }
        const tokens = await this.createTokens(user);
        const hashedRefreshToken = this.hashToken(tokens.refreshToken);
        const publicUser = await this.prisma.adminUser.update({
            where: { id: user.id },
            data: { hashedRefreshToken },
            select: admin_user_select_1.ADMIN_USER_PUBLIC_SELECT,
        });
        return { user: publicUser, ...tokens };
    }
    async logout(userId) {
        await this.prisma.adminUser.updateMany({
            where: { id: userId },
            data: { hashedRefreshToken: null },
        });
        return { message: "Logged out successfully." };
    }
    async me(userId) {
        const user = await this.prisma.adminUser.findUnique({
            where: { id: userId },
            select: admin_user_select_1.ADMIN_USER_PUBLIC_SELECT,
        });
        if (!user || !user.isActive) {
            throw new common_1.UnauthorizedException("Your admin account is inactive or no longer exists.");
        }
        return user;
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        jwt_1.JwtService,
        config_1.ConfigService])
], AuthService);
