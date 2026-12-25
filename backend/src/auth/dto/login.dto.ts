import { IsEmail, IsNotEmpty, IsString, MaxLength } from "class-validator";

export class LoginDto {
  @IsEmail({}, { message: "Please provide a valid email address." })
  @MaxLength(191)
  email!: string;

  @IsString()
  @IsNotEmpty({ message: "Password is required." })
  @MaxLength(128)
  password!: string;
}
