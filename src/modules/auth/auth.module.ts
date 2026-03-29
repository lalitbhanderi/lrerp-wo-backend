import { MailerModule } from '@nestjs-modules/mailer';
import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { SequelizeModule } from '@nestjs/sequelize';
import { AppConstants } from 'src/constants/app.constant';
import { MailServiceService } from 'src/mail-service/mail-service.service';
// import { EmailTemplateFooter } from 'src/models/emailTemplateFooter.model';
// import { EmailTemplateHeader } from 'src/models/emailTemplateHeader.model';
//import { Settings } from 'src/models/settings.model';
import { UserModule } from '../user/user.module';
//import { EmailTemplate } from './../../models/emailTemplate.model';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { JwtStrategy } from './strategy/jwt.strategy';
import { LocalStrategy } from './strategy/local.strategy';
import { OptionalStrategy } from './strategy/optional.strategy';
require('dotenv').config();
const {
  SMTP_HOST,
  SMTP_PORT,
  SMTP_USERNAME,
  SMTP_PASSWORD,
  SMTP_FROM_NAME,
  SMTP_FROM_EMAIL,
} = process.env;
@Module({
  imports: [
    UserModule,
    PassportModule,
    JwtModule.register({
      secret: AppConstants.jwtSecret,
      signOptions: { expiresIn: '1y' },
    }),
    MailerModule.forRoot({
      transport: {
        host: SMTP_HOST,
        port: Number(SMTP_PORT),
        secure: false,
        auth: {
          user: SMTP_USERNAME,
          pass: SMTP_PASSWORD,
        },
      },
      // defaults: {
      //   from: '"' + SMTP_FROM_NAME + '"  ' + "<" + SMTP_FROM_EMAIL + ">"
      // },
    }),
    // SequelizeModule.forFeature([
    //   EmailTemplateHeader,
    //   EmailTemplate,
    //   EmailTemplateFooter,
    //   Settings,
    // ]),
  ],
  controllers: [AuthController],
  providers: [
    AuthService,
    MailServiceService,
    LocalStrategy,
    JwtStrategy,
    OptionalStrategy,
  ],
})
export class AuthModule {}
