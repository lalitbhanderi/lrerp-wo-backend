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
import { AccountGroups } from './account-groups.model';
import { AccountSubGroups } from './account-sub-groups.model';
import { Area } from './area.model';
import { BaseModel } from './base.model';
import { City } from './city.model';
import { Company } from './company.model';
import { State } from './state.model';
import { User } from './user.model';

@Table({
  tableName: 'accounts',
})
export class Account extends BaseModel {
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

  @ForeignKey(() => AccountGroups)
  @Column({
    type: DataType.UUID,
  })
  account_group_id: string;

  @AllowNull
  @ForeignKey(() => AccountSubGroups)
  @Column({
    type: DataType.UUID,
  })
  account_sub_group_id: string;

  @Column
  name: string;

  @Column
  short_name: string;

  @Column
  rpt_name: string; //Account Report Name or Account Reporting Name

  @AllowNull
  @Column({
    type: DataType.ENUM({
      values: [
        `Business Manager`,
        `Cashier`,
        `Floor Incharge`,
        `House Keeper`,
        `Inventory`,
        `Sales`,
        `Supervisor`,
      ],
    }),
  })
  designation: string;

  @Column
  contact_name: string;

  @AllowNull
  @Column({
    type: DataType.ENUM({
      values: [
        `Proprietorship`,
        `Partnership`,
        `LLP`,
        `Private Limited Company`,
        `Limited Company`,
        `Trust/Organisation`,
        `Others`,
      ],
    }),
  })
  constitution: string;

  @Column({
    type: DataType.DECIMAL(15, 2),
  })
  opening_balance: number;

  @AllowNull
  @Column({
    type: DataType.ENUM({
      values: [`Dr`, `Cr`],
    }),
    comment: 'Dr for Debit, 2 for Credit',
  })
  balance_type: string;

  @Column({
    type: DataType.DECIMAL(7, 4),
  })
  share_capital_percent: number;

  @Column
  lf_no: string; // LF No.

  @Column
  barcode: string;

  @Column
  address_line_1: string;

  @Column
  address_line_2: string;

  @Column
  address_line_3: string;

  @Column
  pincode: string;

  @ForeignKey(() => Area)
  @Column({
    type: DataType.UUID,
  })
  area_id: string;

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
  phone: string;

  @Column
  mobile: string;

  @Column
  email: string;

  @Column
  whatsapp_no: string;

  @Column
  fax: string;

  @AllowNull
  @Column({
    type: DataType.ENUM({
      values: [`Regular`, `Deemed Export`, `SEZ`, `Retail`, `Tax`],
    }),
  })
  type: string;

  @AllowNull
  @Column({
    type: DataType.ENUM({
      values: [
        `Local`,
        `Inter-state`,
        `SEZ`,
        `Deemed Export`,
        `Export`,
        `Import`,
        `Local-UT`,
        `Inter-UT`,
        `None`,
        `OGS`,
      ],
    }),
  })
  transaction_type: string;

  @Column
  tin_no: string;

  @AllowNull
  @Column({
    type: DataType.DATEONLY,
  })
  tin_date: Date;

  @Column
  cst_no: string;

  @AllowNull
  @Column({
    type: DataType.DATEONLY,
  })
  cst_date: Date;

  @Column
  cin_no: string;

  @AllowNull
  @Column({
    type: DataType.DATEONLY,
  })
  cin_date: Date;

  @Column
  pan: string;

  @Column
  msme: string;

  @Column
  gstin_1: string;

  @AllowNull
  @Column({
    type: DataType.ENUM({
      values: [`Regular`, `Composition`, `Unregister`, `Consumer`],
    }),
  })
  taxpayer_type_1: string;

  @AllowNull
  @Column({
    type: DataType.DATEONLY,
  })
  valid_from_1: Date;

  @AllowNull
  @Column({
    type: DataType.DATEONLY,
  })
  valid_to_1: Date;

  @Column
  gstin_2: string;

  @AllowNull
  @Column({
    type: DataType.ENUM({
      values: [`Regular`, `Composition`, `Unregister`, `Consumer`],
    }),
  })
  taxpayer_type_2: string;

  @AllowNull
  @Column({
    type: DataType.DATEONLY,
  })
  valid_from_2: Date;

  @AllowNull
  @Column({
    type: DataType.DATEONLY,
  })
  valid_to_2: Date;

  @AllowNull
  @Column({ defaultValue: false })
  enabled_credit_limit: boolean;

  @Column({
    type: DataType.DECIMAL(15, 2),
  })
  set_credit_limit: number;

  @AllowNull
  @Column({ defaultValue: false })
  enabled_days: boolean;

  @Column
  days: number;

  @AllowNull
  @Column({ defaultValue: false })
  point_system: boolean;

  @AllowNull
  @Column({ defaultValue: false })
  print_pt: boolean;

  @AllowNull
  @Column({ defaultValue: false })
  use_as_school: boolean;

  @Column
  remark: string;

  @AllowNull
  @Column({ defaultValue: false })
  second_rate_application: boolean;

  @AllowNull
  @Column({ defaultValue: false })
  opt_for_email_invoice: boolean;

  // @Column({
  //   type: DataType.DECIMAL(5, 2),
  // })
  // gst_percent: number; // GST % (0, 5, 12, 18, 28)

  // @Column({
  //   type: DataType.DECIMAL(5, 2),
  // })
  // cgst_percent: number; // Half of GST (for local)

  // @Column({
  //   type: DataType.DECIMAL(5, 2),
  // })
  // sgst_percent: number; // Half of GST (for local)

  // @Column({
  //   type: DataType.DECIMAL(5, 2),
  // })
  // igst_percent: number; // Full GST (for interstate)

  // @Column
  // gst_description: string; // Notes (e.g., "Essential Goods")

  // @Column
  // gst_hsn_sac: string;

  // @Column
  // gst_unit: string;

  @BelongsTo(() => Area)
  area: Area;

  @BelongsTo(() => City)
  city: City;

  @BelongsTo(() => State)
  state: State;
}
