import {
  IsBoolean,
  IsNumber,
  IsOptional,
  IsString
} from 'class-validator';

export class ProductSizeDto {
  @IsOptional()
  @IsString()
  id?: string;

  @IsOptional()
  @IsString()
  size_id?: string;

  @IsOptional()
  @IsNumber()
  mrp?: number;

  @IsOptional()
  @IsNumber()
  cost_price?: number;

  @IsOptional()
  @IsNumber()
  retail_price?: number;

  @IsOptional()
  @IsNumber()
  wholesale_price?: number;

  @IsOptional()
  @IsNumber()
  opening_stock_qty?: number;

  @IsOptional()
  @IsNumber()
  opening_stock_rate?: number;

  @IsOptional()
  @IsNumber()
  labor_rate?: number;

  @IsOptional()
  @IsNumber()
  purchase_rate?: number;

  @IsOptional()
  @IsNumber()
  master_pkg_carton?: number;

  @IsOptional()
  @IsNumber()
  master_pkg_qty?: number;

  @IsOptional()
  @IsNumber()
  master_pkg_mrp?: number;

  @IsOptional()
  @IsNumber()
  master_pkg_weight?: number;

  @IsOptional()
  @IsNumber()
  master_inr_carton?: number;

  @IsOptional()
  @IsNumber()
  master_inr_qty?: number;

  @IsOptional()
  @IsNumber()
  master_inr_mrp?: number;

  @IsOptional()
  @IsNumber()
  master_inr_weight?: number;

  @IsOptional()
  @IsNumber()
  scheme?: number;

  @IsOptional()
  @IsBoolean()
  scheme_as_amount?: boolean;

  @IsOptional()
  @IsNumber()
  discount_one_percent?: number;

  @IsOptional()
  @IsBoolean()
  discount_one_as_amount?: boolean;

  @IsOptional()
  @IsNumber()
  discount_two_percent?: number;

  @IsOptional()
  @IsBoolean()
  discount_two_as_amount?: boolean;

  @IsOptional()
  @IsNumber()
  scheme_qty?: number;

  @IsOptional()
  @IsNumber()
  scheme_free_qty?: number;

  @IsOptional()
  @IsNumber()
  scheme_free_percent?: number;

  @IsOptional()
  @IsNumber()
  retail_pkg_qty?: number;

  @IsOptional()
  @IsNumber()
  retail_pkg_weight?: number;

  @IsOptional()
  @IsNumber()
  minimum_qty?: number;

  @IsOptional()
  @IsString()
  note_one?: string;

  @IsOptional()
  @IsString()
  note_second?: string;

  @IsOptional()
  @IsString()
  remark?: string;
}
