import { PartialType } from '@nestjs/mapped-types';
import { CreateSalesTransportDto } from './create-sales-transport.dto';

export class UpdateSalesTransportDto extends PartialType(CreateSalesTransportDto) {}
