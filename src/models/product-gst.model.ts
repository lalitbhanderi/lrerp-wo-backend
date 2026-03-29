import {
  AllowNull,
  Column,
  DataType,
  Default,
  ForeignKey,
  PrimaryKey,
  Table,
} from 'sequelize-typescript';
import { BaseModel } from './base.model';
import { Product } from './product.model';

@Table({
  tableName: 'product_gst',
})
export class ProductGST extends BaseModel {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column({
    type: DataType.UUID,
  })
  declare id: string;

  @ForeignKey(() => Product)
  @Column({
    type: DataType.UUID,
  })
  product_id: string;

  @Column({
    type: DataType.ENUM({
      values: [`Normal`, `Jobwork`, `Export`, `GarmentsFootwear`],
    }),
  })
  transaction_type: string;

  @Column({
    type: DataType.DECIMAL(5, 2),
  })
  gst_percent: number; // Total GST %

  @Column({
    type: DataType.DECIMAL(5, 2),
  })
  cgst_percent: number; // Central GST %

  @Column({
    type: DataType.DECIMAL(5, 2),
  })
  sgst_percent: number; // State GST %

  @Column({
    type: DataType.DECIMAL(5, 2),
  })
  igst_percent: number; // Integrated GST %

  @AllowNull
  @Column
  hsn_sac: string;

  @AllowNull
  @Column({
    type: DataType.DECIMAL(5, 2),
  })
  cess_percent: number; // Cess if applicable

  @AllowNull
  @Column({ defaultValue: false })
  gst_inclusive: boolean;

  @AllowNull
  @Column({
    type: DataType.DECIMAL(10, 2),
  })
  sale_value: number; // For Garments/Footwear slabs (e.g. 0% below ₹1000, 12% above ₹1000)
}
