import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Op } from 'sequelize';
import { SalesTransport } from 'src/models/sales-transport.model';
import { JwtUserDTO } from '../auth/dto/JwtUser.dto';
import { CreateSalesTransportDto } from './dto/create-sales-transport.dto';
import { UpdateSalesTransportDto } from './dto/update-sales-transport.dto';

@Injectable()
export class SalesTransportService {
  constructor(
      @InjectModel(SalesTransport)
      private salesTransportModel: typeof SalesTransport
    ) {}
  
  async create(createSalesTransportDto: CreateSalesTransportDto, jwtUserDTO: JwtUserDTO) {
    const { ...rest } = createSalesTransportDto;

    const data = await this.salesTransportModel.create({
      user_id: jwtUserDTO.id,
      ...rest,
    });

    return data;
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
    const { count, rows: transports } = await this.salesTransportModel.findAndCountAll({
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
      transports,
    };
  }

  async findOne(jwtUserDTO: JwtUserDTO, id: string) {
    const data = await this.salesTransportModel.findOne({
      where: { id, user_id: jwtUserDTO.id, is_active: true },
    });
    if (!data) throw new NotFoundException('The transport has been deactivated');
    return data;
  }

  async update(
    jwtUserDTO: JwtUserDTO,
    id: string,
    updateSalesTransportDto: UpdateSalesTransportDto,
  ) {
    const { ...rest } = updateSalesTransportDto;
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
    const data = await this.salesTransportModel.destroy({
      where: { id: existData?.id, user_id: jwtUserDTO.id },
      cascade: true,
    });

    return data;
  }

  async checkExist(id: string) {
    const data = await this.salesTransportModel.findOne({
      where: { id: id },
    });
    if (!data) throw new NotFoundException('Transport Not Found');
    return data;
  }
}
