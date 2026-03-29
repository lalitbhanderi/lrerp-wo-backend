import { IsNumber, IsOptional, IsString } from 'class-validator';

export class AccountTDSPeriodDto {
  @IsOptional()
  @IsString()
  id?: string;

  @IsOptional()
  @IsString()
  from_date: string;

  @IsOptional()
  @IsString()
  to_date: string;

  @IsOptional()
  @IsNumber()
  tds: number;

  @IsOptional()
  @IsNumber()
  surcharge: number;

  @IsOptional()
  @IsNumber()
  edu_cess: number;
}
