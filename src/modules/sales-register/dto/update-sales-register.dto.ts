import { PartialType } from '@nestjs/mapped-types';
import { CreateSalesRegisterDto } from './create-sales-register.dto';

export class UpdateSalesRegisterDto extends PartialType(
  CreateSalesRegisterDto,
) {}
