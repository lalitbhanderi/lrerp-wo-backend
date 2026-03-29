import {
  Column,
  DataType,
  Default,
  PrimaryKey,
  Table
} from 'sequelize-typescript';
import { BaseModel } from './base.model';

@Table({
  tableName: 'states',
})
export class State extends BaseModel {
  @PrimaryKey
  @Default(DataType.UUIDV4) // auto-generate UUID
  @Column({
    type: DataType.UUID,
  })
  declare id: string;

  @Column
  name: string;

  @Column
  state_code: string;
}
