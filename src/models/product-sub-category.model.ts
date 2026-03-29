import {
  Column,
  DataType,
  Default,
  ForeignKey,
  PrimaryKey,
  Table,
} from 'sequelize-typescript';
import { BaseModel } from './base.model';
import { Company } from './company.model';
import { ProductCategories } from './product-category.model';
import { User } from './user.model';

@Table({
  tableName: 'product_sub_categories',
})
export class ProductSubCategories extends BaseModel {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column({
    type: DataType.UUID,
  })
  declare id: string;

  @ForeignKey(() => User)
  @Column({
    type: DataType.UUID,
  })
  user_id: string;

  @ForeignKey(() => Company)
  @Column({
    type: DataType.UUID,
  })
  company_id: string;

  @ForeignKey(() => ProductCategories)
  @Column({
    type: DataType.UUID,
  })
  category_id: string;

  @Column
  description: string;
}
