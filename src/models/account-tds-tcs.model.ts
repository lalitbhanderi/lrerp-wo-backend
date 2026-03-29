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

@Table({
  tableName: 'account_tds_tcs',
})
export class AccountTDSTCS extends BaseModel {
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

  @Column({ defaultValue: false })
  tds_applicable: boolean;

  @Column({
    type: DataType.DECIMAL(12, 2),
  })
  amount: number;

  @Column({
    type: DataType.DECIMAL(5, 3),
  })
  tds: number;

  @Column({
    type: DataType.DECIMAL(5, 3),
  })
  surcharge: number;

  @Column({
    type: DataType.DECIMAL(5, 3),
  })
  edu_cess: number;

  @Column
  nature: string;

  @ForeignKey(() => Account)
  @Column({
    type: DataType.UUID,
  })
  tds_account_id: string;

  @Column({ defaultValue: false })
  tcs_applicable: boolean;

  @Column({
    type: DataType.DECIMAL(5, 3),
  })
  tcs: number;

  @Column({ defaultValue: false })
  depreciation_applicable: boolean;

  @Column({
    type: DataType.DECIMAL(5, 3),
  })
  depreciation_slab: number;

  @ForeignKey(() => Account)
  @Column({
    type: DataType.UUID,
  })
  depreciation_account_id: string;
}
