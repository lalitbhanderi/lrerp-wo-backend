import {
  AllowNull,
  Column,
  DataType,
  Default,
  ForeignKey,
  PrimaryKey,
  Table,
} from 'sequelize-typescript';
import { AccountTDSTCS } from './account-tds-tcs.model';
import { Account } from './account.model';
import { BaseModel } from './base.model';

@Table({
  tableName: 'account_tds_period',
})
export class AccountTDSPeriod extends BaseModel {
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

  @ForeignKey(() => AccountTDSTCS)
  @Column({
    type: DataType.UUID,
  })
  account_tds_tcs_id: string;

  @AllowNull
  @Column({
    type: DataType.DATEONLY,
  })
  from_date: Date;

  @AllowNull
  @Column({
    type: DataType.DATEONLY,
  })
  to_date: Date;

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
}
