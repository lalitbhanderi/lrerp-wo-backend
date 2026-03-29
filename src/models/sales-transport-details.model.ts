import {
  AllowNull,
  BelongsTo,
  Column,
  DataType,
  Default,
  ForeignKey,
  HasOne,
  PrimaryKey,
  Table,
} from 'sequelize-typescript';
import { BaseModel } from './base.model';
import { SalesRegister } from './sales-register.model';
import { SalesTransport } from './sales-transport.model';

@Table({
  tableName: 'sales_transport_details',
})
export class SalesTransportDetails extends BaseModel {
  @PrimaryKey
  @Default(DataType.UUIDV4) // auto-generate UUID
  @Column({
    type: DataType.UUID,
  })
  declare id: string;

  @ForeignKey(() => SalesRegister)
  @Column({
    type: DataType.UUID,
  })
  sale_id: string;

  @AllowNull
  @Column({
    type: DataType.ENUM({
      values: [
        `Bill From-Dispatch From`,
        `Bill To-Ship To`,
        `Combination of 2 and 2`,
        `Regular`,
      ],
    }),
  })
  type: string;

  @AllowNull
  @Column({
    type: DataType.ENUM({
      values: [`Air`, `Rail`, `Road`, `Ship`],
    }),
  })
  mode: string;

  @ForeignKey(() => SalesTransport)
  @Column({
    type: DataType.UUID,
  })
  transport_id: string;

  @Column
  vehicle_no: string;

  @AllowNull
  @Column({
    type: DataType.ENUM({
      values: [`ODC`, `Regular`],
    }),
  })
  vehicle_type: string;

  @Column
  from_pincode: string;

  @Column
  to_pincode: string;

  @Column({
    type: DataType.DECIMAL(12, 2),
  })
  distance_km: number;

  @Column
  doc_id: string;

  @Column
  doc_no: string;

  @AllowNull
  @Column({
    type: DataType.DATEONLY,
    allowNull: true,
  })
  doc_date: Date;

  @Column({ defaultValue: false })
  e_way_bill: boolean;

  @BelongsTo(() => SalesTransport)
  transport: SalesTransport;
}
