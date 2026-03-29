import {
  AllowNull,
  Column,
  DataType,
  Default,
  PrimaryKey,
  Table
} from 'sequelize-typescript';
import { BaseModel } from './base.model';

@Table({
  tableName: 'users',
})
export class User extends BaseModel {
  @PrimaryKey
  @Default(DataType.UUIDV4) // auto-generate UUID
  @Column({
    type: DataType.UUID,
  })
  declare id: string;

  @Column({
    type: DataType.ENUM({
      values: [`1`, `2`],
    }),
    defaultValue: '2',
    comment: '1 for approved, 2 for unapproved',
  })
  is_approved: string;

  @AllowNull
  @Column
  name: string;

  @Column({
    unique: true,
  })
  email: string;

  @Column
  password: string;

  @Column
  phone_number: string;

  @Column({
    allowNull: true,
  })
  verification_token: string;
}
