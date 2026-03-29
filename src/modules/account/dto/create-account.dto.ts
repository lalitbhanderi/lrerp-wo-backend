import { Type } from 'class-transformer';
import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';
import { IsCompanyIdValid } from 'src/common/validators/is-company-id-valid.validator';
import { AccountOthersDto } from './account-others.dto';
import { AccountTDSTCSDto } from './account-tds-tcs.dto';

export class CreateAccountDto {
  @IsNotEmpty()
  @IsString()
  @IsCompanyIdValid({ message: 'Invalid company ID' })
  company_id: string;

  @IsNotEmpty()
  @IsString()
  name: string;

  @IsOptional()
  @IsEmail({}, { message: 'Invalid email address' })
  email: string;

  @IsOptional()
  @IsString()
  mobile: string;

  @ValidateNested()
  @Type(() => AccountOthersDto)
  others: AccountOthersDto;

  @ValidateNested()
  @Type(() => AccountTDSTCSDto)
  tds_tcs: AccountTDSTCSDto;
}
