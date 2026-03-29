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
  tableName: 'sales_vat_tax',
  // paranoid: true,
})
export class SalesVatTax extends BaseModel {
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
