import { Test, TestingModule } from '@nestjs/testing';
import { SalesTransportController } from './sales-transport.controller';
import { SalesTransportService } from './sales-transport.service';

describe('SalesTransportController', () => {
  let controller: SalesTransportController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SalesTransportController],
      providers: [SalesTransportService],
    }).compile();

    controller = module.get<SalesTransportController>(SalesTransportController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
