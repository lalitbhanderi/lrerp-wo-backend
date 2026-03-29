import {
  BelongsTo,
  Column,
  DataType,
  Default,
  ForeignKey,
  HasMany,
  PrimaryKey,
  Table,
} from 'sequelize-typescript';
import { BaseModel } from './base.model';
import { Company } from './company.model';
import { ProductCategories } from './product-category.model';
import { ProductGroup } from './product-group.model';
import { ProductGST } from './product-gst.model';
import { ProductSubCategories } from './product-sub-category.model';
import { ProductUnitOfMeasurement } from './product-unit-of-measurement.model';
import { ProductVariantSize } from './product-variant-size.model';
import { User } from './user.model';
require('dotenv').config();

@Table({
  tableName: 'products',
})
export class Product extends BaseModel {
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

  @Column
  register_type: string;

  @Column({
    type: DataType.ENUM({
      values: [`Taxable`, `Non-Taxable`, `Exempted`],
    }),
  })
  product_type: string;

  @Column({
    type: DataType.ENUM({
      values: [`Purchase`, `Sale`, `Both`, `Service`],
    }),
  })
  nature: string;

  @ForeignKey(() => ProductGroup)
  @Column({
    type: DataType.UUID,
  })
  group_id: string;

  @ForeignKey(() => ProductCategories)
  @Column({
    type: DataType.UUID,
  })
  category_id: string;

  @ForeignKey(() => ProductSubCategories)
  @Column({
    type: DataType.UUID,
  })
  sub_category_id: string;

  @Column
  product_name: string;

  @Column
  slug: string;

  @Column
  bill_name: string;

  @Column
  unicode_name: string;

  @ForeignKey(() => ProductUnitOfMeasurement)
  @Column({
    type: DataType.UUID,
  })
  product_unit_id: string;

  @Column({
    type: DataType.DECIMAL(10, 2),
  })
  rate_per_qty: number;

  @ForeignKey(() => ProductUnitOfMeasurement)
  @Column({
    type: DataType.UUID,
  })
  content_unit_id: string;

  @Column({
    type: DataType.DECIMAL(10, 2),
  })
  content_unit_qty: number;

  @Column({
    type: DataType.ENUM({
      values: [`Qty`, `Pcs`, `Content`],
    }),
  })
  purchase: string;

  @Column({
    type: DataType.ENUM({
      values: [`Qty`, `Pcs`, `Content`],
    }),
  })
  sale: string;

  @Column({
    type: DataType.DECIMAL(12, 2),
  })
  rate: number;

  @Column({
    type: DataType.ENUM({
      values: [`INR`, `USD`, `GBP`, `EUR`, `AUD`, `SGD`],
    }),
  })
  currency: string;

  @Column({
    type: DataType.ENUM({
      values: [`Quantity`, `Amount`],
    }),
  })
  commission_on: string;

  @Column({ defaultValue: false })
  split_product_by_sizewise: boolean;

  @Column({ defaultValue: false })
  favorite: boolean;

  @Column({
    type: DataType.TEXT,
  })
  general_remark: string;

  @HasMany(() => ProductGST, {
    foreignKey: 'product_id',
    sourceKey: 'id',
    onDelete: 'cascade',
  })
  product_gst: ProductGST[];

  @BelongsTo(() => ProductCategories)
  category: ProductCategories;

  @HasMany(() => ProductVariantSize, {
    foreignKey: 'product_id',
    sourceKey: 'id',
    onDelete: 'cascade',
  })
  product_sizes: ProductVariantSize[];
}
