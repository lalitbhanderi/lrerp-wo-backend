import {
  AllowNull,
  BelongsTo,
  Column,
  DataType,
  Default,
  ForeignKey,
  HasMany,
  HasOne,
  PrimaryKey,
  Table,
} from 'sequelize-typescript';
import { Account } from './account.model';
import { BaseModel } from './base.model';
import { Company } from './company.model';
import { SalesItems } from './sales-items.model';
import { SalesTransportDetails } from './sales-transport-details.model';
import { State } from './state.model';
import { User } from './user.model';
require('dotenv').config();

@Table({
  tableName: 'sales_register',
  // paranoid: true,
})
export class SalesRegister extends BaseModel {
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

  @Column
  register_type: string;

  @Column
  nature: string;

  @Column
  invoice_type: string;

  @Column
  tax_type: string;

  @ForeignKey(() => Account)
  @Column({
    type: DataType.UUID,
  })
  account_id: string;

  @Column
  tax_method: string;

  @Column
  branch_name: string;

  @Column
  book: string;

  @Column
  reg_no: string;

  @Column
  address: string;

  @Column
  mobile: string;

  @ForeignKey(() => State)
  @Column({
    type: DataType.UUID,
  })
  state: string; // POS

  @Column
  reg_type: string;

  @Column({
    type: DataType.DECIMAL(12, 2),
  })
  account_balance: number;

  @Column
  bill_no: string;

  @Default(DataType.NOW)
  @Column({
    type: DataType.DATEONLY,
    allowNull: false,
  })
  bill_date: Date;

  @Default(DataType.NOW)
  @Column({
    type: DataType.DATEONLY,
    allowNull: false,
  })
  gstr_3b_date: Date;

  @Column
  challan_no: string;

  @Default(DataType.NOW)
  @Column({
    type: DataType.DATEONLY,
    allowNull: false,
  })
  challan_date: Date;

  @Column
  order_ref_no: string;

  @Default(DataType.NOW)
  @Column({
    type: DataType.DATEONLY,
    allowNull: false,
  })
  order_ref_date: Date;

  @Column({
    type: DataType.DECIMAL(5, 2),
  })
  terms: number;

  @Default(DataType.NOW)
  @Column({
    type: DataType.DATEONLY,
    allowNull: false,
  })
  terms_date: Date;

  @Column
  eway_bill_no: string;

  @Column({
    type: DataType.TEXT,
  })
  memo: string;

  @Column({
    type: DataType.DECIMAL(12, 2),
  })
  other_exp: number;

  @Column({
    type: DataType.DECIMAL(12, 2),
  })
  cd: number;

  @Column
  rcm: string;

  @Column({
    type: DataType.DECIMAL(12, 2),
  })
  cash_received: number;

  @Column({
    type: DataType.DECIMAL(12, 2),
  })
  total_weight: number;

  @Column({
    type: DataType.DECIMAL(12, 2),
  })
  net_balance: number;

  @Column({
    type: DataType.DECIMAL(12, 2),
  })
  sub_total_qty: number;

  @Column({
    type: DataType.DECIMAL(12, 2),
  })
  sub_total_amount: number;

  @Column({
    type: DataType.DECIMAL(12, 2),
  })
  discount_amount: number;

  @Column({
    type: DataType.DECIMAL(12, 2),
  })
  taxable_amount: number;

  @Column({
    type: DataType.DECIMAL(12, 2),
  })
  cgst_amount: number;

  @Column({
    type: DataType.DECIMAL(12, 2),
  })
  sgst_amount: number;

  @Column({
    type: DataType.DECIMAL(12, 2),
  })
  igst_amount: number;

  @Column({
    type: DataType.DECIMAL(12, 2),
  })
  add_less_amount: number;

  @Column({
    type: DataType.DECIMAL(12, 2),
  })
  round_off: number;

  @Column({
    type: DataType.DECIMAL(12, 2),
  })
  net_amount: number;

  @AllowNull
  @Column({
    type: DataType.ENUM({
      values: [`TCS`, `TDS`],
    }),
    comment: 'TCS for Tax Collected at Source, TDS for Tax Deducted at Source',
  })
  tcs_tds: string;

  @Column({
    type: DataType.DECIMAL(5, 2),
  })
  tcs_tds_percentage: number;

  @Column({
    type: DataType.DECIMAL(12, 2),
  })
  tcs_tds_amount: number;

  @Column({
    type: DataType.DECIMAL(12, 2),
  })
  tcs_tds_total_amount: number;

  @Column({
    type: DataType.DECIMAL(12, 2),
  })
  net_payable: number;

  @Column({ defaultValue: false })
  print_bill: boolean;

  @Column({ defaultValue: false })
  original_bill: boolean; // Abbreviation: Ori. | Purpose of the Copy: The original bill given to the Customer.

  @Column({ defaultValue: false })
  duplicate_bill: boolean; // Abbreviation: Dup. | Purpose of the Copy: The duplicate copy kept by the Seller for records.

  @Column({ defaultValue: false })
  triplicate_bill: boolean; // Abbreviation: Trip. | Purpose of the Copy: The triplicate copy may be used for accounting or tax department records.

  @Column({ defaultValue: false })
  fourth_copy_bill: boolean; // Abbreviation: Fort. | Purpose of the Copy: Sometimes called Fortieth Copy or simply the 4th copy, used for internal reference, transporter, or other purposes depending on business need.

  @Column({ defaultValue: false })
  print_ac_balance: boolean;

  @Column({ defaultValue: false })
  to_excel_file: boolean;

  @BelongsTo(() => User)
  user: User;

  @BelongsTo(() => Company)
  company: Company;

  @BelongsTo(() => Account)
  buyer: Account;

  @HasOne(() => SalesTransportDetails, {
    foreignKey: 'sale_id',
    sourceKey: 'id',
    onDelete: 'cascade',
  })
  transport_details: SalesTransportDetails;

  @HasMany(() => SalesItems, {
    foreignKey: 'sale_id',
    sourceKey: 'id',
    onDelete: 'cascade',
  })
  sales_items: SalesItems[];
}
