import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { ProductUnitOfMeasurement } from 'src/models/product-unit-of-measurement.model';
import { User } from 'src/models/user.model';
import { ProductUnitOfMeasurementController } from './product-unit-of-measurement.controller';
import { ProductUnitOfMeasurementService } from './product-unit-of-measurement.service';

@Module({
  imports: [SequelizeModule.forFeature([ProductUnitOfMeasurement, User])],
  controllers: [ProductUnitOfMeasurementController],
  providers: [ProductUnitOfMeasurementService],
  exports: [SequelizeModule, ProductUnitOfMeasurementService],
})
export class ProductUnitOfMeasurementModule {}
