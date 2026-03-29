import {
  AllowNull,
  BelongsTo,
  Column,
  DataType,
  Default,
  ForeignKey,
  PrimaryKey,
  Table,
} from 'sequelize-typescript';
import { Area } from './area.model';
import { BaseModel } from './base.model';
import { City } from './city.model';
import { State } from './state.model';
import { User } from './user.model';

@Table({
  tableName: 'companies',
})
export class Company extends BaseModel {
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

  @Column
  name: string;

  @Column
  email: string;

  @Column
  username: string;

  @Column
  address_line_1: string;

  @Column
  address_line_2: string;

  @Column
  address_line_3: string;

  @ForeignKey(() => Area)
  @Column({
    type: DataType.UUID,
  })
  area_id: string;

  @ForeignKey(() => City)
  @Column({
    type: DataType.UUID,
  })
  city_id: string;

  @ForeignKey(() => State)
  @Column({
    type: DataType.UUID,
  })
  state_id: string;

  @Column
  mobile: string;

  @Column
  gstin_no: string;

  @AllowNull
  @Column({
    type: DataType.DATEONLY,
  })
  gst_date: Date;

  @Column
  pan: string;

  @Column
  cin_no: string;

  @BelongsTo(() => Area)
  area: Area;

  @BelongsTo(() => City)
  city: City;

  @BelongsTo(() => State)
  state: State;
}
