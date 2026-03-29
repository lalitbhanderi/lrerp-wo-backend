import { IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";
import { IsCompanyIdValid } from "src/common/validators/is-company-id-valid.validator";

export class CreateProductSizeDto {
    @IsNotEmpty()
    @IsString()
    @IsCompanyIdValid({ message: 'Invalid company ID' })
    company_id: string;

    @IsNotEmpty()
    @IsString()
    description: string;

    @IsOptional()
    @IsNumber()
    ordinal_position: string;
}
