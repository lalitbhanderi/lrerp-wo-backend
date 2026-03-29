import {
  IsBoolean,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';

export class ProductGSTDto {
  @IsOptional()
  @IsString()
  id?: string;

  @IsNotEmpty()
  @IsString()
  transaction_type: string;

  @IsOptional()
  @IsNumber()
  gst_percent?: number;

  @IsOptional()
  @IsNumber()
  cgst_percent?: number;

  @IsOptional()
  @IsNumber()
  sgst_percent?: number;

  @IsOptional()
  @IsNumber()
  igst_percent?: number;

  @IsOptional()
  @IsString()
  hsn_sac?: string;

  @IsOptional()
  @IsBoolean()
  gst_inclusive?: boolean;

  @IsOptional()
  @IsNumber()
  sale_value?: number;

  @IsOptional()
  @IsNumber()
  cess_percent?: number;
}
