import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { SalesTransport } from 'src/models/sales-transport.model';
import { SalesTransportController } from './sales-transport.controller';
import { SalesTransportService } from './sales-transport.service';

@Module({
  imports: [SequelizeModule.forFeature([SalesTransport])],
  controllers: [SalesTransportController],
  providers: [SalesTransportService],
  exports: [SequelizeModule, SalesTransportService],
})
export class SalesTransportModule {}
