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
  tableName: 'sales_expenses',
  // paranoid: true,
})
export class SalesExpenses extends BaseModel {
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
    type: DataType.DECIMAL(12, 2),
  })
  amount: number;
}
