import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class UserForgotPassword {
  @IsNotEmpty()
  @IsString()
  @IsEmail()
  email: string;
}
