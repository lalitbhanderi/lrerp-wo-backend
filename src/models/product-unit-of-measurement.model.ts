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
  tableName: 'product_unit_of_measurement',
})
export class ProductUnitOfMeasurement extends BaseModel {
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
  decimal: number;

  @Column
  divisible: number;

  @Column({ defaultValue: false })
  show_HxWxL_frame: boolean;
}
