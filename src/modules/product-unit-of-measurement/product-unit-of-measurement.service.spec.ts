import { Test, TestingModule } from '@nestjs/testing';
import { ProductUnitOfMeasurementService } from './product-unit-of-measurement.service';

describe('ProductUnitOfMeasurementService', () => {
  let service: ProductUnitOfMeasurementService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ProductUnitOfMeasurementService],
    }).compile();

    service = module.get<ProductUnitOfMeasurementService>(ProductUnitOfMeasurementService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
