import { Test, TestingModule } from '@nestjs/testing';
import { ProductUnitOfMeasurementController } from './product-unit-of-measurement.controller';
import { ProductUnitOfMeasurementService } from './product-unit-of-measurement.service';

describe('ProductUnitOfMeasurementController', () => {
  let controller: ProductUnitOfMeasurementController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProductUnitOfMeasurementController],
      providers: [ProductUnitOfMeasurementService],
    }).compile();

    controller = module.get<ProductUnitOfMeasurementController>(ProductUnitOfMeasurementController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
