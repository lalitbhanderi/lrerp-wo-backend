import {
  Column,
  DataType,
  Default,
  ForeignKey,
  PrimaryKey,
  Table,
} from 'sequelize-typescript';
import { BaseModel } from './base.model';
import { Company } from './company.model';
import { User } from './user.model';
require('dotenv').config();

@Table({
  tableName: 'product_sizes',
})
export class ProductSize extends BaseModel {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column({
    type: DataType.UUID,
  })
  declare id: string;

  @ForeignKey(() => User)
  @Column({
    type: DataType.UUID,
  })
  user_id: string;

  @ForeignKey(() => Company)
  @Column({
    type: DataType.UUID,
  })
  company_id: string;

  @Column
  description: string;

  @Column
  unicode_name: string;

  @Column
  remark: string;

  @Column
  ordinal_position: number;
}
