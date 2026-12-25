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
exports.AdminUsersService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const client_1 = require("@prisma/client");
const bcrypt = __importStar(require("bcryptjs"));
const prisma_service_1 = require("../database/prisma.service");
const admin_user_select_1 = require("./admin-user.select");
let AdminUsersService = class AdminUsersService {
    constructor(prisma, configService) {
        this.prisma = prisma;
        this.configService = configService;
    }
    get saltRounds() {
        const value = Number(this.configService.get("BCRYPT_SALT_ROUNDS", "10"));
        return Number.isInteger(value) && value >= 4 && value <= 15 ? value : 10;
    }
    async findAll(query) {
        const page = query.page ?? 1;
        const limit = query.limit ?? 20;
        const where = {};
        if (query.search?.trim()) {
            const search = query.search.trim();
            where.OR = [
                { name: { contains: search } },
                { email: { contains: search } },
            ];
        }
        if (query.role)
            where.role = query.role;
        const [items, total] = await this.prisma.$transaction([
            this.prisma.adminUser.findMany({
                where,
                select: admin_user_select_1.ADMIN_USER_PUBLIC_SELECT,
                orderBy: { createdAt: "desc" },
                skip: (page - 1) * limit,
                take: limit,
            }),
            this.prisma.adminUser.count({ where }),
        ]);
        return {
            items,
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit),
        };
    }
    async findOne(id) {
        const user = await this.prisma.adminUser.findUnique({
            where: { id },
            select: admin_user_select_1.ADMIN_USER_PUBLIC_SELECT,
        });
        if (!user)
            throw new common_1.NotFoundException("Admin user not found.");
        return user;
    }
    async create(dto) {
        const email = dto.email.trim().toLowerCase();
        const existing = await this.prisma.adminUser.findUnique({
            where: { email },
            select: { id: true },
        });
        if (existing) {
            throw new common_1.ConflictException("An admin user with this email already exists.");
        }
        const passwordHash = await bcrypt.hash(dto.password, this.saltRounds);
        return this.prisma.adminUser.create({
            data: {
                name: dto.name.trim(),
                email,
                passwordHash,
                role: dto.role ?? client_1.AdminRole.ADMIN,
                isActive: dto.isActive ?? true,
            },
            select: admin_user_select_1.ADMIN_USER_PUBLIC_SELECT,
        });
    }
    async update(id, dto, actor) {
        const existing = await this.prisma.adminUser.findUnique({
            where: { id },
        });
        if (!existing)
            throw new common_1.NotFoundException("Admin user not found.");
        const nextRole = dto.role ?? existing.role;
        const nextActive = dto.isActive ?? existing.isActive;
        if (existing.id === actor.id && !nextActive) {
            throw new common_1.BadRequestException("You cannot deactivate your own account.");
        }
        if (existing.role === client_1.AdminRole.SUPER_ADMIN &&
            existing.isActive &&
            (nextRole !== client_1.AdminRole.SUPER_ADMIN || !nextActive)) {
            const activeSuperAdmins = await this.prisma.adminUser.count({
                where: { role: client_1.AdminRole.SUPER_ADMIN, isActive: true },
            });
            if (activeSuperAdmins <= 1) {
                throw new common_1.BadRequestException("At least one active super admin is required.");
            }
        }
        const data = {};
        if (dto.name !== undefined)
            data.name = dto.name.trim();
        if (dto.email !== undefined) {
            const email = dto.email.trim().toLowerCase();
            if (email !== existing.email) {
                const conflict = await this.prisma.adminUser.findUnique({
                    where: { email },
                    select: { id: true },
                });
                if (conflict && conflict.id !== id) {
                    throw new common_1.ConflictException("An admin user with this email already exists.");
                }
                data.email = email;
            }
        }
        if (dto.role !== undefined)
            data.role = dto.role;
        if (dto.isActive !== undefined)
            data.isActive = dto.isActive;
        if (dto.password !== undefined) {
            data.passwordHash = await bcrypt.hash(dto.password, this.saltRounds);
        }
        if (dto.password !== undefined || !nextActive) {
            data.hashedRefreshToken = null;
        }
        if (Object.keys(data).length === 0) {
            return this.findOne(id);
        }
        return this.prisma.adminUser.update({
            where: { id },
            data,
            select: admin_user_select_1.ADMIN_USER_PUBLIC_SELECT,
        });
    }
    async remove(id, actor) {
        if (id === actor.id) {
            throw new common_1.BadRequestException("You cannot delete your own account.");
        }
        const existing = await this.prisma.adminUser.findUnique({
            where: { id },
        });
        if (!existing)
            throw new common_1.NotFoundException("Admin user not found.");
        if (existing.role === client_1.AdminRole.SUPER_ADMIN && existing.isActive) {
            const activeSuperAdmins = await this.prisma.adminUser.count({
                where: { role: client_1.AdminRole.SUPER_ADMIN, isActive: true },
            });
            if (activeSuperAdmins <= 1) {
                throw new common_1.BadRequestException("At least one active super admin is required.");
            }
        }
        await this.prisma.adminUser.delete({ where: { id } });
        return { id, message: "Admin user deleted successfully." };
    }
};
exports.AdminUsersService = AdminUsersService;
exports.AdminUsersService = AdminUsersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        config_1.ConfigService])
], AdminUsersService);
