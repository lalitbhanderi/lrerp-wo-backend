import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Op } from 'sequelize';
import { Company } from 'src/models/company.model';
import { JwtUserDTO } from '../auth/dto/JwtUser.dto';
import { CreateCompanyDto } from './dto/create-company.dto';
import { UpdateCompanyDto } from './dto/update-company.dto';

@Injectable()
export class CompanyService {
  constructor(
    @InjectModel(Company)
    private companyModel: typeof Company,
  ) {}

  async create(createCompanyDto: CreateCompanyDto, jwtUserDTO: JwtUserDTO) {
    const { ...rest } = createCompanyDto;

    const data = await this.companyModel.create({
      user_id: jwtUserDTO.id,
      ...rest,
    });

    return data;
  }

  async findAll(
    jwtUserDTO: JwtUserDTO,
    keyword: string,
  ) {
    let optionalFilter = {};
    if (keyword) {
      optionalFilter = {
        ...optionalFilter,
        name: { [Op.like]: `%${keyword}%` },
      };
    }
    const { rows: companies } = await this.companyModel.findAndCountAll({
      where: {
        [Op.and]: [{ user_id: jwtUserDTO.id }],
        ...optionalFilter,
      },
      order: [['name', 'asc']],
    });
    return {
      companies,
    };
  }

  async findOne(jwtUserDTO: JwtUserDTO, id: string) {
    const data = await this.companyModel.findOne({
      where: { id, user_id: jwtUserDTO.id, is_active: true },
    });
    if (!data) throw new NotFoundException('The company has been deactivated');
    return data;
  }

  async update(
    jwtUserDTO: JwtUserDTO,
    id: string,
    updateCompanyDto: UpdateCompanyDto,
  ) {
    const { ...rest } = updateCompanyDto;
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
    const data = await this.companyModel.destroy({
      where: { id: existData?.id, user_id: jwtUserDTO.id },
      cascade: true,
    });

    return data;
  }

  async checkExist(id: string) {
    const data = await this.companyModel.findOne({
      where: { id: id },
    });
    if (!data) throw new NotFoundException('Company Not Found');
    return data;
  }
}
