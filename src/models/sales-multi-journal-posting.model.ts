import {
  Column,
  DataType,
  Default,
  ForeignKey,
  PrimaryKey,
  Table,
} from 'sequelize-typescript';
import { Account } from './account.model';
import { BaseModel } from './base.model';
import { SalesRegister } from './sales-register.model';

@Table({
  tableName: 'sales_multi_journal_posting',
})
export class SalesMultiJournalPosting extends BaseModel {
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

  @ForeignKey(() => Account)
  @Column({
    type: DataType.UUID,
  })
  multi_jv_account_id: string;

  @Column({
    type: DataType.DECIMAL(12, 2),
  })
  amount: number;
}
