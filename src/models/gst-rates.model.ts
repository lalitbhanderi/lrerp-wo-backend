import {
  Column,
  DataType,
  Default,
  PrimaryKey,
  Table,
} from 'sequelize-typescript';
import { BaseModel } from './base.model';
require('dotenv').config();

@Table({
  tableName: 'gst_rates',
})
export class GSTRate extends BaseModel {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column({
    type: DataType.UUID,
  })
  declare id: string;

  @Column({
    type: DataType.DECIMAL(5, 2),
  })
  gst_percent: number; // GST % (0, 5, 12, 18, 28)

  @Column({
    type: DataType.DECIMAL(5, 2),
  })
  cgst_percent: number; // Half of GST (for local)

  @Column({
    type: DataType.DECIMAL(5, 2),
  })
  sgst_percent: number; // Half of GST (for local)

  @Column({
    type: DataType.DECIMAL(5, 2),
  })
  igst_percent: number; // Full GST (for interstate)

  @Column
  description: string; // Notes (e.g., "Essential Goods")
}
