import { Type } from 'class-transformer';
import { IsArray, IsNotEmpty, IsString, ValidateNested } from 'class-validator';
import { IsCompanyIdValid } from 'src/common/validators/is-company-id-valid.validator';
import { ProductSizeDto } from './product-sizes.dto';
import { ProductGSTDto } from './product-gst.dto';

export class CreateProductDto {
  @IsNotEmpty()
  @IsString()
  @IsCompanyIdValid({ message: 'Invalid company ID' })
  company_id: string;

  @IsNotEmpty()
  @IsString()
  product_name: string;

  @IsNotEmpty()
  @IsString()
  register_type: string;

  @IsNotEmpty()
  @IsString()
  product_type: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ProductGSTDto)
  product_gst: ProductGSTDto[];

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ProductSizeDto)
  product_sizes: ProductSizeDto[];
}
