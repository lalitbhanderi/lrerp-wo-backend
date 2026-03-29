import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { IsCompanyIdValidConstraint } from 'src/common/validators/is-company-id-valid.validator';
import { Company } from 'src/models/company.model';
import { CompanyController } from './company.controller';
import { CompanyService } from './company.service';

@Module({
  imports: [SequelizeModule.forFeature([Company])],
  controllers: [CompanyController],
  providers: [CompanyService, IsCompanyIdValidConstraint],
  exports: [SequelizeModule, CompanyService, IsCompanyIdValidConstraint],
})
export class CompanyModule {}
