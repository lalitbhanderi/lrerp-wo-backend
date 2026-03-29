import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Op } from 'sequelize';
import { Address } from 'src/models/address.model';
import { JwtUserDTO } from '../auth/dto/JwtUser.dto';
import { CreateAddressDto } from './dto/create-address.dto';
import { UpdateAddressDto } from './dto/update-address.dto';

@Injectable()
export class AddressService {
  constructor(
      @InjectModel(Address)
      private addressModel: typeof Address
    ) {}
  
    async create(createAddressDto: CreateAddressDto, jwtUserDTO: JwtUserDTO) {
      const { ...rest } = createAddressDto;
  
      const data = await this.addressModel.create({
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
      const { count, rows: records } = await this.addressModel.findAndCountAll({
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
        records,
      };
    }
  
    async findOne(jwtUserDTO: JwtUserDTO, id: string) {
      const data = await this.addressModel.findOne({
        where: { id, user_id: jwtUserDTO.id, is_active: true },
      });
      if (!data) throw new NotFoundException('The record has been deactivated');
      return data;
    }
  
    async update(
      jwtUserDTO: JwtUserDTO,
      id: string,
      updateAddressDto: UpdateAddressDto,
    ) {
      const { ...rest } = updateAddressDto;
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
      const data = await this.addressModel.destroy({
        where: { id: existData?.id, user_id: jwtUserDTO.id },
        cascade: true,
      });
  
      return data;
    }
  
    async checkExist(id: string) {
      const data = await this.addressModel.findOne({
        where: { id: id },
      });
      if (!data) throw new NotFoundException('Record Not Found');
      return data;
    }
}
