import {
  BelongsTo,
  Column,
  DataType,
  Default,
  ForeignKey,
  PrimaryKey,
  Table,
} from 'sequelize-typescript';
import { BaseModel } from './base.model';
import { City } from './city.model';
import { State } from './state.model';

@Table({
  tableName: 'areas',
})
export class Area extends BaseModel {
  @PrimaryKey
  @Default(DataType.UUIDV4) // auto-generate UUID
  @Column({
    type: DataType.UUID,
  })
  declare id: string;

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

  @Column
  name: string;

  @Column
  pincode: string;

  @BelongsTo(() => City)
  city: City;

  @BelongsTo(() => State)
  state: State;
}
