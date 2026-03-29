import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Op } from 'sequelize';
import { AccountOthers } from 'src/models/account-other.model';
import { AccountTDSPeriod } from 'src/models/account-tds-period.model';
import { AccountTDSTCS } from 'src/models/account-tds-tcs.model';
import { Account } from 'src/models/account.model';
import { JwtUserDTO } from '../auth/dto/JwtUser.dto';
import { AccountTDSPeriodDto } from './dto/account-tds-period.dto';
import { CreateAccountDto } from './dto/create-account.dto';
import { UpdateAccountDto } from './dto/update-account.dto';
import { Area } from 'src/models/area.model';
import { City } from 'src/models/city.model';
import { State } from 'src/models/state.model';

@Injectable()
export class AccountService {
  constructor(
    @InjectModel(Account)
    private accountModel: typeof Account,
    @InjectModel(AccountOthers)
    private accountOthersModel: typeof AccountOthers,
    @InjectModel(AccountTDSTCS)
    private accountTDSTCSModel: typeof AccountTDSTCS,
    @InjectModel(AccountTDSPeriod)
    private accountTDSPeriodModel: typeof AccountTDSPeriod,
  ) {}

  async create(createAccountDto: CreateAccountDto, jwtUserDTO: JwtUserDTO) {
    const { ...rest } = createAccountDto;

    const data = await this.accountModel.create({
      user_id: jwtUserDTO.id,
      ...rest,
    });

    if (createAccountDto.others) {
      await this.accountOthersModel.create({
        ...createAccountDto.others,
        account_id: data.id,
      });
    }

    if (createAccountDto?.tds_tcs) {
      const account_tds_tcs = await this.accountTDSTCSModel.create({
        ...createAccountDto.tds_tcs,
        account_id: data.id,
      });
      if (createAccountDto?.tds_tcs?.tds_period) {
        await this.createTDSPeriod(
          data.id,
          account_tds_tcs?.id,
          createAccountDto?.tds_tcs?.tds_period,
        );
      }
    }

    return data;
  }

  async createTDSPeriod(
    account_id: string,
    account_tds_tcs_id: string,
    tds_period: AccountTDSPeriodDto[],
  ) {
    return Promise.all(
      tds_period.map((items) =>
        this.accountTDSPeriodModel.create({
          ...items,
          account_id,
          account_tds_tcs_id,
        }),
      ),
    );
  }

  async findAll(
    jwtUserDTO: JwtUserDTO,
    keyword: string,
    offset: number = 0,
    limit: number = 10,
  ) {
    let optionalFilter = {};
    if (keyword) {
      optionalFilter = {
        ...optionalFilter,
        name: { [Op.like]: `%${keyword}%` },
      };
    }
    const { count, rows: accounts } = await this.accountModel.findAndCountAll({
      include: [
        { model: Area, attributes: ['id', 'name', 'pincode'] },
        { model: City, attributes: ['id', 'name'] },
        { model: State, attributes: ['id', 'name', 'state_code'] },
      ],
      where: {
        [Op.and]: [{ user_id: jwtUserDTO.id }],
        ...optionalFilter,
      },
      order: [['createdAt', 'desc']],
      offset: offset ? offset * limit : 0,
      limit: limit,
    });
    return {
      count: count,
      current_page: offset ? +offset : 0,
      total_pages: Math.ceil(count / limit),
      accounts,
    };
  }

  async findOne(jwtUserDTO: JwtUserDTO, id: string) {
    const data = await this.accountModel.findOne({
      include: [
        { model: Area, attributes: ['id', 'name', 'pincode'] },
        { model: City, attributes: ['id', 'name'] },
        { model: State, attributes: ['id', 'name', 'state_code'] },
      ],
      where: { id, user_id: jwtUserDTO.id, is_active: true },
    });
    if (!data) throw new NotFoundException('The account has been deactivated');
    return data;
  }

  async update(
    jwtUserDTO: JwtUserDTO,
    id: string,
    updateAccountDto: UpdateAccountDto,
  ) {
    const { ...rest } = updateAccountDto;
    const data = await this.checkExist(id);

    // Update main data
    await data.update({
      user_id: jwtUserDTO.id,
      ...rest,
    });

    return data;
  }

  async remove(jwtUserDTO: JwtUserDTO, id: string) {
    const existData = await this.checkExist(id);
    const data = await this.accountModel.destroy({
      where: { id: existData?.id, user_id: jwtUserDTO.id },
      cascade: true,
    });

    return data;
  }

  async checkExist(id: string) {
    const data = await this.accountModel.findOne({
      where: { id: id },
    });
    if (!data) throw new NotFoundException('Account Not Found');
    return data;
  }
}
