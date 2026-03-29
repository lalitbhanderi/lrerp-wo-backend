import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Account } from 'src/models/account.model';
import { Company } from 'src/models/company.model';
import { ProductSize } from 'src/models/product-size.model';
import { Product } from 'src/models/product.model';
import { SalesAddLess } from 'src/models/sales-add-less-details.model';
import { SalesExpenses } from 'src/models/sales-expenses.model';
import { SalesItems } from 'src/models/sales-items.model';
import { SalesMultiJournalPosting } from 'src/models/sales-multi-journal-posting.model';
import { SalesRegister } from 'src/models/sales-register.model';
import { SalesTransportDetails } from 'src/models/sales-transport-details.model';
import { SalesTransport } from 'src/models/sales-transport.model';
import { SalesVatTax } from 'src/models/sales_vat_tax.model';
import { User } from 'src/models/user.model';
import { SalesRegisterController } from './sales-register.controller';
import { SalesRegisterService } from './sales-register.service';
import { ProductGST } from 'src/models/product-gst.model';

@Module({
  imports: [
    SequelizeModule.forFeature([
      SalesRegister,
      SalesAddLess,
      SalesItems,
      SalesExpenses,
      SalesVatTax,
      Product,
      ProductSize,
      ProductGST,
      User,
      Company,
      Account,
      SalesTransportDetails,
      SalesTransport,
      SalesMultiJournalPosting,
    ]),
  ],
  controllers: [SalesRegisterController],
  providers: [SalesRegisterService],
  exports: [SequelizeModule, SalesRegisterService],
})
export class SalesRegisterModule {}
