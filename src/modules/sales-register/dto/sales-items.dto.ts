import { IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class SalesItemsDto {
  @IsOptional()
  @IsString()
  id?: string;

  @IsOptional()
  @IsString()
  product_id?: string;

  @IsNotEmpty()
  @IsString()
  product_size_id?: string;

  @IsOptional()
  @IsString()
  description: string;

  @IsNotEmpty()
  @IsString()
  size: string;

  @IsOptional()
  @IsNumber()
  box: number;

  @IsOptional()
  @IsNumber()
  pcs: number;

  @IsNotEmpty()
  @IsNumber()
  qty: number;

  @IsOptional()
  @IsString()
  uom: string;

  @IsNotEmpty()
  @IsNumber()
  gross_rate: number;

  @IsNotEmpty()
  @IsNumber()
  scm_percent: number;

  @IsOptional()
  @IsNumber()
  disc1_percent: number;

  @IsOptional()
  @IsNumber()
  disc2_percent: number;

  @IsOptional()
  @IsNumber()
  basic_rate?: number;

  @IsOptional()
  @IsNumber()
  cgst_percent?: number;

  @IsOptional()
  @IsNumber()
  cgst_amount?: number;

  @IsOptional()
  @IsNumber()
  sgst_percent?: number;

  @IsOptional()
  @IsNumber()
  sgst_amount?: number;

  @IsOptional()
  @IsNumber()
  igst_percent?: number;

  @IsOptional()
  @IsNumber()
  igst_amount?: number;

  @IsOptional()
  @IsNumber()
  amount?: number;

  @IsOptional()
  @IsString()
  remark?: string;
}
