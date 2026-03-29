import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { ProductSize } from 'src/models/product-size.model';
import { ProductSizeController } from './product-size.controller';
import { ProductSizeService } from './product-size.service';

@Module({
  imports: [SequelizeModule.forFeature([ProductSize])],
  controllers: [ProductSizeController],
  providers: [ProductSizeService],
  exports: [SequelizeModule, ProductSizeService],
})
export class ProductSizeModule {}
