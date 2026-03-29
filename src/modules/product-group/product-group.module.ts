import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { ProductGroup } from 'src/models/product-group.model';
import { ProductGroupController } from './product-group.controller';
import { ProductGroupService } from './product-group.service';

@Module({
  imports: [SequelizeModule.forFeature([ProductGroup])],
  controllers: [ProductGroupController],
  providers: [ProductGroupService],
  exports: [SequelizeModule, ProductGroupService],
})
export class ProductGroupModule {}
