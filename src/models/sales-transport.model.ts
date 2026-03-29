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

@Table({
  tableName: 'sales_transports',
})
export class SalesTransport extends BaseModel {
  @PrimaryKey
  @Default(DataType.UUIDV4) // auto-generate UUID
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
  name: string;

  @Column
  short_name: string;

  @Column
  address_line_1: string;

  @Column
  address_line_2: string;

  @Column
  address_line_3: string;

  @Column
  phone: string;

  @Column
  mobile: string;

  @Column
  gst_tin_no: string;

  @Column
  pan: string;
}
