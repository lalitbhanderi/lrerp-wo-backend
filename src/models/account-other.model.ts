import {
  AllowNull,
  Column,
  DataType,
  Default,
  ForeignKey,
  PrimaryKey,
  Table,
} from 'sequelize-typescript';
import { Account } from './account.model';
import { Address } from './address.model';
import { BaseModel } from './base.model';

@Table({
  tableName: 'account_others',
})
export class AccountOthers extends BaseModel {
  @PrimaryKey
  @Default(DataType.UUIDV4) // auto-generate UUID
  @Column({
    type: DataType.UUID,
  })
  declare id: string;

  @ForeignKey(() => Account)
  @Column({
    type: DataType.UUID,
  })
  account_id: string;

  @Column
  sale_contact_person: string;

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
  sale_designation: string;

  @Column
  sale_phone: string;

  @Column
  sale_mobile: string;

  @Column
  sale_whatsapp_no: string;

  @Column
  sale_email: string;

  @Column
  account_contact_person: string;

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
  account_designation: string;

  @Column
  account_phone: string;

  @Column
  account_mobile: string;

  @Column
  account_whatsapp_no: string;

  @Column
  account_email: string;

  @Column
  beneficiary_ac_no: string;

  @Column
  beneficiary_ifsc_micr_code: string;

  @Column
  beneficiary_bank_name: string;

  @Column
  beneficiary_branch_details: string;

  @ForeignKey(() => Address) // we use same address table for delivery also
  @Column({
    type: DataType.UUID,
  })
  delivery_to_id: string;

  @Column({
    type: DataType.DECIMAL(5, 2),
  })
  rate_of_int: number; // rate of interest % (p.a.)

  @ForeignKey(() => Address) // we use same address table for Finance Company also
  @Column({
    type: DataType.UUID,
  })
  finance_company_id: string;
}
