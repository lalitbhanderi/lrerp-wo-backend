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
import { BaseModel } from './base.model';
import { Company } from './company.model';
import { User } from './user.model';
import { State } from './state.model';
import { City } from './city.model';
import { Area } from './area.model';

@Table({
  tableName: 'addresses',
})
export class Address extends BaseModel {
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

  @AllowNull
  @Column({
    type: DataType.ENUM({
      values: [`1`, `2`, `3`, `4`],
    }),
    comment: '1 for Delivery, 2 for Dispatch, 3 for Broker, 4 for Finance Company',
  })
  address_type: string;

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

  @ForeignKey(() => Account)
  @Column({
    type: DataType.UUID,
  })
  account_id: string;
  
  @ForeignKey(() => Area)
  @Column({
    type: DataType.UUID,
  })
  area_id: string;

  @ForeignKey(() => State)
  @Column({
    type: DataType.UUID,
  })
  state_id: string;

  @ForeignKey(() => City)
  @Column({
    type: DataType.UUID,
  })
  city_id: string;

  @ForeignKey(() => Address) // we use same address table for broker also
  @Column({
    type: DataType.UUID,
  })
  broker_id: string;

   @Column({
    type: DataType.DECIMAL(5, 2),
  })
  brokerage_percent: number;

  @AllowNull
  @Column({
    type: DataType.ENUM({
      values: [`1`, `2`],
    }),
    comment: '1 for Total Amount, 2 for Net Amount',
  })
  brokerage_on_bill: string;
  
  @Column
  pincode: string;

  @Column
  email: string;  
}
