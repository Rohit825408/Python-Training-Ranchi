import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from "@nestjs/common";
import { AdminRole } from "@prisma/client";
import { CurrentUser } from "../common/decorators/current-user.decorator";
import { Roles } from "../common/decorators/roles.decorator";
import type { AuthUser } from "../common/interfaces/auth-user.interface";
import { AdminUsersService } from "./admin-users.service";
import type { PaginatedAdminUsers } from "./admin-users.service";
import type { PublicAdminUser } from "./admin-user.select";
import { CreateAdminUserDto } from "./dto/create-admin-user.dto";
import { ListAdminUsersQueryDto } from "./dto/list-admin-users-query.dto";
import { UpdateAdminUserDto } from "./dto/update-admin-user.dto";

@Controller("admin/users")
export class AdminUsersController {
  constructor(private readonly adminUsersService: AdminUsersService) {}

  @Get()
  findAll(
    @Query() query: ListAdminUsersQueryDto,
  ): Promise<PaginatedAdminUsers> {
    return this.adminUsersService.findAll(query);
  }

  @Post()
  @Roles(AdminRole.SUPER_ADMIN)
  create(@Body() dto: CreateAdminUserDto): Promise<PublicAdminUser> {
    return this.adminUsersService.create(dto);
  }

  @Get(":id")
  findOne(@Param("id") id: string): Promise<PublicAdminUser> {
    return this.adminUsersService.findOne(id);
  }

  @Patch(":id")
  @Roles(AdminRole.SUPER_ADMIN)
  update(
    @Param("id") id: string,
    @Body() dto: UpdateAdminUserDto,
    @CurrentUser() actor: AuthUser,
  ): Promise<PublicAdminUser> {
    return this.adminUsersService.update(id, dto, actor);
  }

  @Delete(":id")
  @Roles(AdminRole.SUPER_ADMIN)
  remove(
    @Param("id") id: string,
    @CurrentUser() actor: AuthUser,
  ): Promise<{ id: string; message: string }> {
    return this.adminUsersService.remove(id, actor);
  }
}
