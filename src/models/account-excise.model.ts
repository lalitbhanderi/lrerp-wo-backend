import {
  AllowNull,
  Column,
  DataType,
  Default,
  ForeignKey,
  PrimaryKey,
  Table,
} from 'sequelize-typescript';
import { Account } from './account.model';
import { Address } from './address.model';
import { BaseModel } from './base.model';

@Table({
  tableName: 'account_excise',
})
export class AccountExcise extends BaseModel {
  @PrimaryKey
  @Default(DataType.UUIDV4) // auto-generate UUID
  @Column({
    type: DataType.UUID,
  })
  declare id: string;

  @ForeignKey(() => Account)
  @Column({
    type: DataType.UUID,
  })
  account_id: string;

  @Column
  c_ex_regd_no: string;

  @Column
  div: string;

  @Column
  range: string;

  @Column
  address_line_1: string;

  @Column
  address_line_2: string;

  @Column
  address_line_3: string;

  @Column({
    type: DataType.DECIMAL(12, 2),
  })
  commission_rate: number;

  @Column
  state: string;
}
