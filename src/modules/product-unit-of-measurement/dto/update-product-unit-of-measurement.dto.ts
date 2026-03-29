import { PartialType } from '@nestjs/mapped-types';
import { CreateProductUnitOfMeasurementDto } from './create-product-unit-of-measurement.dto';

export class UpdateProductUnitOfMeasurementDto extends PartialType(CreateProductUnitOfMeasurementDto) {}
