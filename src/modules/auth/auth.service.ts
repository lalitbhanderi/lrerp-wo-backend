import { MailerService } from '@nestjs-modules/mailer';
import {
  ForbiddenException,
  Injectable,
  UnauthorizedException,
  UnprocessableEntityException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/sequelize';
import { Op } from 'sequelize';
// import { MailServiceService } from 'src/mail-service/mail-service.service';
// import { Organizations } from 'src/models/organizations.model';
// import { Retailer } from 'src/models/retailer.model';
// import { Settings } from 'src/models/settings.model';
// import { Stores } from 'src/models/stores.model';
import { User } from 'src/models/user.model';
//import { HelperService } from 'src/services/Helper.service';
import { UserService } from '../user/user.service';
// import { EmailTemplate } from './../../models/emailTemplate.model';
import { UserAuthenticateInterface } from './../user/interfaces/userAuthenticate.interface';
import { JwtUserDTO } from './dto/JwtUser.dto';
import { UserForgotPassword } from './dto/UserForgotPassword.dto';
import { UserLoginDTO } from './dto/UserLogin.dto';
import { SignUpDTO } from './dto/sign-up.dto';
import { Company } from 'src/models/company.model';
import { CreateCompanyDto } from '../company/dto/create-company.dto';
const bcrypt = require('bcryptjs');
const { FRONEND_BASE_URL, ADMIN_BASE_URL } = process.env;
const moment = require('moment');
@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private jwtService: JwtService,
    @InjectModel(User)
    private userModel: typeof User,
    @InjectModel(Company)
    private companyModel: typeof Company,
    // @InjectModel(EmailTemplate)
    // private emailTemplateModel: typeof EmailTemplate,
    // @InjectModel(Settings)
    // private settingsModel: typeof Settings,
    // private readonly mailerService: MailerService,
    // private mailService?: MailServiceService,
  ) {}

  async login(userLoginDTO: UserLoginDTO) {
    const userAuthenticateInterface: UserAuthenticateInterface = {
      username: userLoginDTO.username,
      password: userLoginDTO.password,
    };
    const user = await this.userService.authenticate(userAuthenticateInterface);
    if (!user) throw new UnauthorizedException();
    return user;
  }

  async signJWT(user: JwtUserDTO) {
    const payload = {
      id: user.id,
      email: user.email,
    };

    const token = this.jwtService.sign(payload);
    return token;
  }

  async signUpUser(signUprDTO: SignUpDTO) {
    const checkEmail = await this.checkEmail(signUprDTO.email);
    if (signUprDTO.password !== signUprDTO.confirm_password) {
      throw new ForbiddenException(
        'Password and confirm password does not match.',
      );
    }

    const hash = bcrypt.hashSync(signUprDTO.password, 10);
    const user = await this.userModel.create({
      is_approved: 2,
      name: signUprDTO.name,
      email: signUprDTO.email,
      password: hash,
      mobile: signUprDTO.mobile,
    });

    if (signUprDTO.companies?.length) {
      await this.createCompanies(user.id, signUprDTO.companies);
    }

    // const helperService = await new HelperService();
    // const userData = {
    //   NAME: user?.name,
    //   LINK: FRONEND_BASE_URL + '/sign-in',
    // };
    // const retailerEmailContent = await helperService.emailTemplateContent(
    //   1,
    //   userData,
    // );
    // this.mailService.sendMail(
    //   user.email,
    //   retailerEmailContent.subject,
    //   retailerEmailContent.body,
    // );

    // const adminData = {
    //   NAME: user?.name,
    //   EMAIL: user.email,
    //   ROLE: 'Retailer',
    //   LINK: ADMIN_BASE_URL + 'retailers/edit/' + user.id,
    // };
    // const adminEmailContent = await helperService.emailTemplateContent(
    //   5,
    //   adminData,
    // );
    // const adminEmail = await helperService.getSettings(
    //   this.settingsModel,
    //   'info_email',
    // );
    // this.mailService.sendMail(
    //   adminEmail.description,
    //   adminEmailContent.subject,
    //   adminEmailContent.body,
    // );
    return user;
  }

  async createCompanies(user_id: string, companies: CreateCompanyDto[]) {
    return Promise.all(
      companies.map((size) =>
        this.companyModel.create({
          ...size,
          user_id,
        }),
      ),
    );
  }

  //   async forgotPassword(userForgotPassword: UserForgotPassword) {
  //     const user = await this.userModel.findOne({
  //       where: { email: userForgotPassword.email },
  //     });
  //     if (!user) throw new UnprocessableEntityException('Invalid email.');
  //     const verification_token = bcrypt.hashSync(`${user.email}-${user.id}`, 10);
  //     await user.update({
  //       verification_token: verification_token,
  //     });
  //     const helperService = await new HelperService();
  //     const userData = {
  //       // 'NAME': user.firstName+(user.lastName ? ' '+user.lastName : ''),
  //       NAME: user?.name,
  //       LINK: FRONEND_BASE_URL + '/reset-password?token=' + verification_token,
  //       LINK_1: FRONEND_BASE_URL + '/contact-us',
  //     };
  //     const emailContent = await helperService.emailTemplateContent(2, userData);
  //     this.mailService.sendMail(
  //       user.email,
  //       emailContent.subject,
  //       emailContent.body,
  //     );
  //     return true;
  //   }

  //   async resetPassword(
  //     token: string,
  //     password: string,
  //     confirm_password: string,
  //   ) {
  //     const status = true;
  //     const message = '';
  //     const user = await this.userModel.findOne({
  //       attributes: ['password', 'id'],
  //       where: {
  //         verification_token: token,
  //         // deletedAt: null
  //       },
  //     });
  //     if (!user) {
  //       return {
  //         status: false,
  //         message: "User doesn't exist",
  //       };
  //       // throw new BadRequestException();
  //     }
  //     if (user.verification_token) {
  //       return {
  //         status: false,
  //         message: 'Password has already been reset, please login',
  //       };
  //     }
  //     if (password !== confirm_password) {
  //       return {
  //         status: false,
  //         message: 'Password and confirm password mismatched',
  //       };
  //     }
  //     const hash = bcrypt.hashSync(password, 10);
  //     const userExisted = await this.userModel.findOne({
  //       where: {
  //         id: user.id,
  //         // deletedAt: null
  //       },
  //     });
  //     await user.update({
  //       password: hash,
  //       verification_token: null,
  //     });
  //     return { status, message };
  //   }

  async checkEmail(emailId) {
    const emailExist = await this.userModel.findOne({
      where: {
        email: emailId,
      },
    });
    if (emailExist) {
      throw new UnprocessableEntityException(
        'Email already exist, Please try another.',
      );
    }
  }

 

async getCompanies(jwtUserDTO: JwtUserDTO) {
  const companies = await this.companyModel.findAll({
    where: {
      user_id: jwtUserDTO?.id,
    },
    order: [['name', 'asc']],
    raw: true,
  });

  // Fetch user to get created date
  const user = await this.userModel.findOne({
    where: { id: jwtUserDTO?.id },
    raw: true,
  });

  const userCreatedDate = moment(user?.createdAt); // 2020-09-10 ...
  const currentDate = moment();

  // Financial year starts from April 1st
  const startYear =
    userCreatedDate.month() >= 3
      ? userCreatedDate.year()
      : userCreatedDate.year() - 1;

  const endYear =
    currentDate.month() >= 3 ? currentDate.year() : currentDate.year();

  const financialYears: { start: string; end: string }[] = [];

  for (let year = endYear; year >= startYear; year--) {
    financialYears.push({
      start: moment(`${year}-04-01`).format('YYYY-MM-DD'),
      end: moment(`${year + 1}-03-31`).format('YYYY-MM-DD'),
    });
  }

  const companiesWithYears = companies.map((company) => ({
    ...company,
    financial_years: financialYears,
  }));

return { companies: companiesWithYears, };
}
}
