import { Test, TestingModule } from '@nestjs/testing';

import { SalesRegisterController } from './sales-register.controller';
import { SalesRegisterService } from './sales-register.service';

describe('SalesRegisterController', () => {
  let controller: SalesRegisterController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SalesRegisterController],
      providers: [SalesRegisterService],
    }).compile();

    controller = module.get<SalesRegisterController>(SalesRegisterController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
