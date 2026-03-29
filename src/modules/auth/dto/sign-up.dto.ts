import {
  IsArray,
  IsNotEmpty,
  IsOptional,
  IsString,
  Length,
  ValidateNested,
} from 'class-validator';
import { UserSignUpDTO } from './user-sign-up.dto';
import { CreateCompanyDto } from 'src/modules/company/dto/create-company.dto';
import { Type } from 'class-transformer';

export class SignUpDTO extends UserSignUpDTO {
  @IsOptional()
  mobile: string;

  @IsOptional()
  website: string;

  @IsOptional()
  address: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateCompanyDto)
  companies: CreateCompanyDto[];
}
