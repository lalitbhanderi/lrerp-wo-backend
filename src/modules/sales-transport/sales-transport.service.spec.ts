import { Test, TestingModule } from '@nestjs/testing';
import { SalesTransportService } from './sales-transport.service';

describe('SalesTransportService', () => {
  let service: SalesTransportService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SalesTransportService],
    }).compile();

    service = module.get<SalesTransportService>(SalesTransportService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
