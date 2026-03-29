import {
  AutoIncrement,
  BelongsTo,
  Column,
  DataType,
  Default,
  ForeignKey,
  PrimaryKey,
  Table,
} from 'sequelize-typescript';
import { BaseModel } from './base.model';
import { User } from './user.model';
import { Product } from './product.model';
import { SalesRegister } from './sales-register.model';
import { ProductSize } from './product-size.model';
const moment = require('moment');
require('dotenv').config();
const { CURRENCY } = process.env;

@Table({
  tableName: 'sales_items',
  // paranoid: true,
})
export class SalesItems extends BaseModel {
  @PrimaryKey
  @Default(DataType.UUIDV4) // auto-generate UUID
  @Column({
    type: DataType.UUID,
  })
  declare id: string;

  @ForeignKey(() => SalesRegister)
  @Column({
    type: DataType.UUID,
  })
  sale_id: string;

  @ForeignKey(() => Product)
  @Column({
    type: DataType.UUID,
  })
  product_id: string;

  @ForeignKey(() => ProductSize)
  @Column({
    type: DataType.UUID,
  })
  product_size_id: string;

  @ForeignKey(() => User)
  @Column({
    type: DataType.UUID,
  })
  user_id: string;

  //   @ForeignKey(() => Company)
  //   @Column
  //   company_id: number;

  //   @ForeignKey(() => Account)
  //   @Column
  //   account_id: number;

  @Column
  description: string;

  @Column
  size: string;

  @Column
  box: number;

  @Column
  pcs: number;

  @Column({
    type: DataType.DECIMAL(10, 2),
  })
  qty: number;

  @Column
  uom: string;

  @Column({
    type: DataType.DECIMAL(12, 2),
  })
  gross_rate: number;

  @Column({
    type: DataType.DECIMAL(5, 2),
  })
  scm_percent: number;

  @Column({
    type: DataType.DECIMAL(5, 2),
  })
  disc1_percent: number;

  @Column({
    type: DataType.DECIMAL(5, 2),
  })
  disc2_percent: number;

  @Column({
    type: DataType.DECIMAL(12, 2),
  })
  basic_rate: number;

  @Column({
    type: DataType.DECIMAL(5, 2),
  })
  cgst_percent: number;

  @Column({
    type: DataType.DECIMAL(12, 2),
  })
  cgst_amount: number;

  @Column({
    type: DataType.DECIMAL(5, 2),
  })
  sgst_percent: number;

  @Column({
    type: DataType.DECIMAL(12, 2),
  })
  sgst_amount: number;

  @Column({
    type: DataType.DECIMAL(5, 2),
  })
  igst_percent: number;

  @Column({
    type: DataType.DECIMAL(12, 2),
  })
  igst_amount: string;

  @Column({
    type: DataType.DECIMAL(12, 2),
  })
  amount: string;

  @Column({
    type: DataType.TEXT,
  })
  remark: string;

  @BelongsTo(() => Product)
  product: Product;
}
