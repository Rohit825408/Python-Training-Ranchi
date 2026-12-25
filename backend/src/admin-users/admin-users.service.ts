import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { AdminRole, Prisma } from "@prisma/client";
import * as bcrypt from "bcryptjs";
import type { AuthUser } from "../common/interfaces/auth-user.interface";
import { PrismaService } from "../database/prisma.service";
import { ADMIN_USER_PUBLIC_SELECT } from "./admin-user.select";
import type { PublicAdminUser } from "./admin-user.select";
import type { CreateAdminUserDto } from "./dto/create-admin-user.dto";
import type { ListAdminUsersQueryDto } from "./dto/list-admin-users-query.dto";
import type { UpdateAdminUserDto } from "./dto/update-admin-user.dto";

export interface PaginatedAdminUsers {
  items: PublicAdminUser[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

@Injectable()
export class AdminUsersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly configService: ConfigService,
  ) {}

  private get saltRounds(): number {
    const value = Number(
      this.configService.get<string>("BCRYPT_SALT_ROUNDS", "10"),
    );
    return Number.isInteger(value) && value >= 4 && value <= 15 ? value : 10;
  }

  async findAll(
    query: ListAdminUsersQueryDto,
  ): Promise<PaginatedAdminUsers> {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    const where: Prisma.AdminUserWhereInput = {};

    if (query.search?.trim()) {
      const search = query.search.trim();
      where.OR = [
        { name: { contains: search } },
        { email: { contains: search } },
      ];
    }
    if (query.role) where.role = query.role;

    const [items, total] = await this.prisma.$transaction([
      this.prisma.adminUser.findMany({
        where,
        select: ADMIN_USER_PUBLIC_SELECT,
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

  async findOne(id: string): Promise<PublicAdminUser> {
    const user = await this.prisma.adminUser.findUnique({
      where: { id },
      select: ADMIN_USER_PUBLIC_SELECT,
    });
    if (!user) throw new NotFoundException("Admin user not found.");
    return user;
  }

  async create(dto: CreateAdminUserDto): Promise<PublicAdminUser> {
    const email = dto.email.trim().toLowerCase();
    const existing = await this.prisma.adminUser.findUnique({
      where: { email },
      select: { id: true },
    });
    if (existing) {
      throw new ConflictException(
        "An admin user with this email already exists.",
      );
    }

    const passwordHash = await bcrypt.hash(dto.password, this.saltRounds);

    return this.prisma.adminUser.create({
      data: {
        name: dto.name.trim(),
        email,
        passwordHash,
        role: dto.role ?? AdminRole.ADMIN,
        isActive: dto.isActive ?? true,
      },
      select: ADMIN_USER_PUBLIC_SELECT,
    });
  }

  async update(
    id: string,
    dto: UpdateAdminUserDto,
    actor: AuthUser,
  ): Promise<PublicAdminUser> {
    const existing = await this.prisma.adminUser.findUnique({
      where: { id },
    });
    if (!existing) throw new NotFoundException("Admin user not found.");

    const nextRole = dto.role ?? existing.role;
    const nextActive = dto.isActive ?? existing.isActive;

    if (existing.id === actor.id && !nextActive) {
      throw new BadRequestException("You cannot deactivate your own account.");
    }

    if (
      existing.role === AdminRole.SUPER_ADMIN &&
      existing.isActive &&
      (nextRole !== AdminRole.SUPER_ADMIN || !nextActive)
    ) {
      const activeSuperAdmins = await this.prisma.adminUser.count({
        where: { role: AdminRole.SUPER_ADMIN, isActive: true },
      });
      if (activeSuperAdmins <= 1) {
        throw new BadRequestException(
          "At least one active super admin is required.",
        );
      }
    }

    const data: Prisma.AdminUserUpdateInput = {};

    if (dto.name !== undefined) data.name = dto.name.trim();
    if (dto.email !== undefined) {
      const email = dto.email.trim().toLowerCase();
      if (email !== existing.email) {
        const conflict = await this.prisma.adminUser.findUnique({
          where: { email },
          select: { id: true },
        });
        if (conflict && conflict.id !== id) {
          throw new ConflictException(
            "An admin user with this email already exists.",
          );
        }
        data.email = email;
      }
    }
    if (dto.role !== undefined) data.role = dto.role;
    if (dto.isActive !== undefined) data.isActive = dto.isActive;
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
      select: ADMIN_USER_PUBLIC_SELECT,
    });
  }

  async remove(
    id: string,
    actor: AuthUser,
  ): Promise<{ id: string; message: string }> {
    if (id === actor.id) {
      throw new BadRequestException("You cannot delete your own account.");
    }

    const existing = await this.prisma.adminUser.findUnique({
      where: { id },
    });
    if (!existing) throw new NotFoundException("Admin user not found.");

    if (existing.role === AdminRole.SUPER_ADMIN && existing.isActive) {
      const activeSuperAdmins = await this.prisma.adminUser.count({
        where: { role: AdminRole.SUPER_ADMIN, isActive: true },
      });
      if (activeSuperAdmins <= 1) {
        throw new BadRequestException(
          "At least one active super admin is required.",
        );
      }
    }

    await this.prisma.adminUser.delete({ where: { id } });
    return { id, message: "Admin user deleted successfully." };
  }
}
