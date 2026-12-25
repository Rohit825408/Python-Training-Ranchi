import {
  IsBoolean,
  IsEmail,
  IsEnum,
  IsOptional,
  IsString,
  Length,
  MaxLength,
  MinLength,
} from "class-validator";
import { AdminRole } from "@prisma/client";

export class CreateAdminUserDto {
  @IsString()
  @Length(2, 120, { message: "Name must be between 2 and 120 characters." })
  name!: string;

  @IsEmail({}, { message: "Please provide a valid email address." })
  @MaxLength(191)
  email!: string;

  @IsString()
  @MinLength(6, { message: "Password must be at least 6 characters long." })
  @MaxLength(128)
  password!: string;

  @IsOptional()
  @IsEnum(AdminRole, { message: "Role must be SUPER_ADMIN or ADMIN." })
  role?: AdminRole;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
