import { IsNotEmpty, IsString } from 'class-validator';
import { IsCompanyIdValid } from 'src/common/validators/is-company-id-valid.validator';

export class CreateProductGroupDto {
  @IsNotEmpty()
  @IsString()
  @IsCompanyIdValid({ message: 'Invalid company ID' })
  company_id: string;

  @IsNotEmpty()
  @IsString()
  description: string;
}
