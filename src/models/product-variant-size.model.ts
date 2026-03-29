import {
  BelongsTo,
  Column,
  DataType,
  Default,
  ForeignKey,
  PrimaryKey,
  Table,
} from 'sequelize-typescript';
import { BaseModel } from './base.model';
import { ProductSize } from './product-size.model';
import { Product } from './product.model';
require('dotenv').config();

@Table({
  tableName: 'product_variant_sizes',
})
export class ProductVariantSize extends BaseModel {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column({
    type: DataType.UUID,
  })
  declare id: string;

  @ForeignKey(() => Product)
  @Column({
    type: DataType.UUID,
  })
  product_id: string;

  @ForeignKey(() => ProductSize)
  @Column({
    type: DataType.UUID,
  })
  size_id: string;

  @Column({
    type: DataType.DECIMAL(5, 2),
  })
  content_qty: number;

  @Column
  barcode: string;

  @Column({
    type: DataType.DECIMAL(5, 2),
  })
  opening_stock_qty: number;

  @Column({
    type: DataType.DECIMAL(10, 2),
  })
  opening_stock_rate: number;

  @Column({
    type: DataType.DECIMAL(10, 2),
  })
  mrp: number; //Retail price

  @Column({
    type: DataType.DECIMAL(10, 2),
  })
  retail_price: number; //Selling price

  @Column({
    type: DataType.DECIMAL(10, 2),
  })
  wholesale_price: number; //Wholesale/2nd rate

  @Column({
    type: DataType.DECIMAL(10, 2),
  })
  labor_rate: number;

  @Column({
    type: DataType.DECIMAL(10, 2),
  })
  cost_price: number; //Purchase cost

  @Column({
    type: DataType.DECIMAL(10, 2),
  })
  purchase_rate: number; //Purchase rate

  @Column({
    type: DataType.DECIMAL(10, 2),
  })
  master_pkg_carton: number;

  @Column({
    type: DataType.DECIMAL(5, 2),
  })
  master_pkg_qty: number;

  @Column({
    type: DataType.DECIMAL(10, 2),
  })
  master_pkg_mrp: number;

  @Column({
    type: DataType.DECIMAL(10, 2),
  })
  master_pkg_weight: number;

  @Column({
    type: DataType.DECIMAL(10, 2),
  })
  master_inr_carton: number;

  @Column({
    type: DataType.DECIMAL(5, 2),
  })
  master_inr_qty: number;

  @Column({
    type: DataType.DECIMAL(10, 2),
  })
  master_inr_mrp: number;

  @Column({
    type: DataType.DECIMAL(10, 2),
  })
  master_inr_weight: number;

  @Column({
    type: DataType.DECIMAL(10, 2),
  })
  scheme: number;

  @Column({ defaultValue: false })
  scheme_as_amount: boolean;

  @Column({
    type: DataType.DECIMAL(5, 2),
  })
  discount_one_percent: number;

  @Column({ defaultValue: false })
  discount_one_as_amount: boolean;

  @Column({
    type: DataType.DECIMAL(5, 2),
  })
  discount_two_percent: number;

  @Column({ defaultValue: false })
  discount_two_as_amount: boolean;

  @Column({
    type: DataType.DECIMAL(5, 2),
  })
  scheme_qty: number;

  @Column
  scheme_free_qty: number;

  @Column({
    type: DataType.DECIMAL(10, 2),
  })
  scheme_free_percent: number;

  @Column({
    type: DataType.DECIMAL(5, 2),
  })
  retail_pkg_qty: number;

  @Column({
    type: DataType.DECIMAL(5, 2),
  })
  retail_pkg_weight: number;

  @Column
  rol: number; //Reorder level for this size(rol)

  @Column({
    type: DataType.DECIMAL(10, 2),
  })
  minimum_qty: number; //mol

  @Column({
    type: DataType.TEXT,
  })
  note_one: string;

  @Column({
    type: DataType.TEXT,
  })
  note_second: string;

  @Column({
    type: DataType.TEXT,
  })
  remark: string;

  @BelongsTo(() => Product)
  product: Product;

  @BelongsTo(() => ProductSize)
  size: ProductSize;
}
