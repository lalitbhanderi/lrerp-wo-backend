import {
  Body,
  Controller,
  Get,
  Post,
  Request as RequestDec,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ResponseError, ResponseSuccess } from 'src/common/dto/response.dto';
import { IResponse } from 'src/common/interfaces/response.interface';
import { AuthService } from './auth.service';
import { ResetPasswordDTO } from './dto/reset-password.dto';
import { UserForgotPassword } from './dto/UserForgotPassword.dto';
import { SignUpDTO } from './dto/sign-up.dto';

@Controller()
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @UseGuards(AuthGuard('local'))
  @Post('sign-in')
  async signIn(@RequestDec() req): Promise<IResponse> {
    const user: any = req.user;
    const access_token = await this.authService.signJWT(user);
    return new ResponseSuccess('Sign In', { access_token, user });
  }

  @Post('sign-up')
  async signUp(@Body() signUpUser: SignUpDTO): Promise<IResponse> {
    const isRegistered = await this.authService.signUpUser(signUpUser);
    return new ResponseSuccess('Sign Up', isRegistered);
  }

  @UseGuards(AuthGuard('jwt'))
   @Get('companies')
    async findAll(
      @RequestDec() req,
    ) {
      const data = await this.authService.getCompanies(
        req.user,
      );
      return new ResponseSuccess('Companies.', data);
    }

  @Get('getServerConfiguration')
  async getServerConfiguration(): Promise<IResponse> {
    return new ResponseSuccess('Configuration ', { today: new Date() });
  }

  // @Post('forgot-password')
  // async forgotPassword(
  //   @Body() userForgotPassword: UserForgotPassword,
  // ): Promise<IResponse> {
  //   const isLinkSend = await this.authService.forgotPassword(
  //     userForgotPassword,
  //   );
  //   return new ResponseSuccess('Password rest link has been sent', isLinkSend);
  // }

  // @Post('reset-password')
  // async resetPassword(
  //   @Body() resetPasswordDTO: ResetPasswordDTO,
  // ): Promise<IResponse> {
  //   const isLinkSend = await this.authService.resetPassword(
  //     resetPasswordDTO.token,
  //     resetPasswordDTO.password,
  //     resetPasswordDTO.confirm_password,
  //   );
  //   if (isLinkSend.status) {
  //     return new ResponseSuccess(
  //       'Password has been reset successfully, you can log in now',
  //       isLinkSend,
  //     );
  //   } else {
  //     return new ResponseError(isLinkSend.message, isLinkSend);
  //   }
  // }
}
