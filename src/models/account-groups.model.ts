import {
  Column,
  DataType,
  Default,
  PrimaryKey,
  Table
} from 'sequelize-typescript';
import { BaseModel } from './base.model';

@Table({
  tableName: 'account_groups',
})
export class AccountGroups extends BaseModel {
  @PrimaryKey
  @Default(DataType.UUIDV4) // auto-generate UUID
  @Column({
    type: DataType.UUID,
  })
  declare id: string;

  @Column
  description: string;
}
