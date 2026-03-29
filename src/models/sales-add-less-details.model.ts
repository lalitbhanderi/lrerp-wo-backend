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
require('dotenv').config();

@Table({
  tableName: 'sales_add_less_details',
})
export class SalesAddLess extends BaseModel {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column({
    type: DataType.UUID,
  })
  declare id: string;

  @ForeignKey(() => SalesRegister)
  @Column({
    type: DataType.UUID,
  })
  sale_id: string;

  @Column
  description: string;

  @Column({
    type: DataType.DECIMAL(5, 2),
  })
  percent: number;

  @Column({
    type: DataType.DECIMAL(12, 2),
  })
  amount: number;
}
