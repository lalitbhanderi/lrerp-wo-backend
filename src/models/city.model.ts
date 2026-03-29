import {
  BelongsTo,
  Column,
  DataType,
  Default,
  ForeignKey,
  PrimaryKey,
  Table
} from 'sequelize-typescript';
import { BaseModel } from './base.model';
import { State } from './state.model';

@Table({
  tableName: 'cities',
})
export class City extends BaseModel {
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

  @Column
  name: string;

  @BelongsTo(() => State)
  state: State;
}
