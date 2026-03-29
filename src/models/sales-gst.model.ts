import {
  Column,
  DataType,
  Default,
  ForeignKey,
  PrimaryKey,
  Table,
} from 'sequelize-typescript';
import { BaseModel } from './base.model';
import { SalesRegister } from './sales-register.model';

@Table({
  tableName: 'sales_gst',
})
export class SalesGST extends BaseModel {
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

  @Column({
    type: DataType.DECIMAL(12, 2),
  })
  taxable_amount: number;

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
}
