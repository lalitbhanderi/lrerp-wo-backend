import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { ProductCategories } from 'src/models/product-category.model';
import { User } from 'src/models/user.model';
import { ProductCategoryController } from './product-category.controller';
import { ProductCategoryService } from './product-category.service';

@Module({
  imports: [SequelizeModule.forFeature([ProductCategories, User])],
  controllers: [ProductCategoryController],
  providers: [ProductCategoryService],
  exports: [SequelizeModule, ProductCategoryService],
})
export class ProductCategoryModule {}
