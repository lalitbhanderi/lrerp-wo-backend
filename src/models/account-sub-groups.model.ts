import {
  Column,
  DataType,
  Default,
  ForeignKey,
  PrimaryKey,
  Table
} from 'sequelize-typescript';
import { AccountGroups } from './account-groups.model';
import { BaseModel } from './base.model';

@Table({
  tableName: 'account_sub_groups',
})
export class AccountSubGroups extends BaseModel {
  @PrimaryKey
  @Default(DataType.UUIDV4) // auto-generate UUID
  @Column({
    type: DataType.UUID,
  })
  declare id: string;

  @ForeignKey(() => AccountGroups)
  @Column({
    type: DataType.UUID,
  })
  account_group_id: string;

  @Column
  description: string;
}
