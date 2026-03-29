import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { ProductCategories } from 'src/models/product-category.model';
import { ProductSubCategories } from 'src/models/product-sub-category.model';
import { User } from 'src/models/user.model';
import { ProductSubCategoryController } from './product-sub-category.controller';
import { ProductSubCategoryService } from './product-sub-category.service';

@Module({
  imports: [
    SequelizeModule.forFeature([ProductSubCategories, ProductCategories, User]),
  ],
  controllers: [ProductSubCategoryController],
  providers: [ProductSubCategoryService],
  exports: [SequelizeModule, ProductSubCategoryService],
})
export class ProductSubCategoryModule {}
