import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { AccountGroups } from 'src/models/account-groups.model';
import { AccountOthers } from 'src/models/account-other.model';
import { AccountSubGroups } from 'src/models/account-sub-groups.model';
import { AccountTDSPeriod } from 'src/models/account-tds-period.model';
import { AccountTDSTCS } from 'src/models/account-tds-tcs.model';
import { Account } from 'src/models/account.model';
import { AccountController } from './account.controller';
import { AccountService } from './account.service';

@Module({
  imports: [
    SequelizeModule.forFeature([
      Account,
      AccountGroups,
      AccountSubGroups,
      AccountOthers,
      AccountTDSTCS,
      AccountTDSPeriod,
    ]),
  ],
  controllers: [AccountController],
  providers: [AccountService],
  exports: [SequelizeModule, AccountService],
})
export class AccountModule {}
