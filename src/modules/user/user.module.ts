import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { User } from 'src/models/user.model';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import { Company } from 'src/models/company.model';

@Module({
  imports: [SequelizeModule.forFeature([User, Company])],
  controllers: [UserController],
  providers: [UserService],
  exports: [SequelizeModule, UserService],
})
export class UserModule {}
