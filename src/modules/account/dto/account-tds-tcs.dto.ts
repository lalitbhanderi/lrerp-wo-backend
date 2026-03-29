import { Type } from 'class-transformer';
import {
  IsArray,
  IsBoolean,
  IsNumber,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';
import { AccountTDSPeriodDto } from './account-tds-period.dto';

export class AccountTDSTCSDto {
  @IsOptional()
  @IsString()
  id?: string;

  @IsOptional()
  @IsBoolean()
  tds_applicable?: boolean;

  @IsOptional()
  @IsNumber()
  amount: number;

  @IsOptional()
  @IsNumber()
  tds: number;

  @IsOptional()
  @IsNumber()
  surcharge: number;

  @IsOptional()
  @IsNumber()
  edu_cess: number;

  @IsOptional()
  @IsString()
  nature: string;

  @IsOptional()
  @IsString()
  tds_account_id: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => AccountTDSPeriodDto)
  tds_period: AccountTDSPeriodDto[];

  @IsOptional()
  @IsBoolean()
  tcs_applicable?: boolean;

  @IsOptional()
  @IsNumber()
  tcs: number;

  @IsOptional()
  @IsBoolean()
  depreciation_applicable?: boolean;

  @IsOptional()
  @IsNumber()
  depreciation_slab: number;

  @IsOptional()
  @IsString()
  depreciation_account_id: string;
}
