import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { GSTRate } from 'src/models/gst-rates.model';
import { ProductCategories } from 'src/models/product-category.model';
import { ProductGroup } from 'src/models/product-group.model';
import { ProductGST } from 'src/models/product-gst.model';
import { ProductSubCategories } from 'src/models/product-sub-category.model';
import { ProductUnitOfMeasurement } from 'src/models/product-unit-of-measurement.model';
import { ProductVariantSize } from 'src/models/product-variant-size.model';
import { Product } from 'src/models/product.model';
import { ProductController } from './product.controller';
import { ProductService } from './product.service';

@Module({
  imports: [
    SequelizeModule.forFeature([
      Product,
      ProductGroup,
      ProductCategories,
      ProductSubCategories,
      ProductGST,
      ProductUnitOfMeasurement,
      ProductVariantSize,
      GSTRate,
    ]),
  ],
  controllers: [ProductController],
  providers: [ProductService],
  exports: [SequelizeModule, ProductService],
})
export class ProductModule {}
