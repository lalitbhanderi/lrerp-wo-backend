import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Op } from 'sequelize';
import { ProductSize } from 'src/models/product-size.model';
import { JwtUserDTO } from '../auth/dto/JwtUser.dto';
import { CreateProductSizeDto } from './dto/create-product-size.dto';
import { UpdateProductSizeDto } from './dto/update-product-size.dto';

@Injectable()
export class ProductSizeService {
  constructor(
      @InjectModel(ProductSize)
      private productSizeModel: typeof ProductSize,
    ) {}
  
    async create(
      createProductSizeDto: CreateProductSizeDto,
      jwtUserDTO: JwtUserDTO,
    ) {
      const {company_id,ordinal_position, ...rest } = createProductSizeDto;
      const ordinal = await this.productSizeModel.count({ where: { company_id: company_id } }) + 1;
      const data = await this.productSizeModel.create({
        user_id: jwtUserDTO.id,
        ordinal_position: ordinal_position ? ordinal_position : ordinal,
        company_id: company_id,
        ...rest,
      });
  
      return data;
    }
  
    async findAll(jwtUserDTO: JwtUserDTO, keyword: string) {
      let optionalFilter = {};
      if (keyword) {
        optionalFilter = {
          ...optionalFilter,
          name: { [Op.like]: `%${keyword}%` },
        };
      }
      const { rows: sizes } = await this.productSizeModel.findAndCountAll({
        where: {
          [Op.and]: [{ user_id: jwtUserDTO.id }],
          ...optionalFilter,
        },
        order: [['ordinal_position', 'asc']],
      });
      return {
        sizes,
      };
    }
  
    async findOne(jwtUserDTO: JwtUserDTO, id: string) {
      const data = await this.productSizeModel.findOne({
        where: { id, user_id: jwtUserDTO.id, is_active: true },
      });
      if (!data) throw new NotFoundException('The size has been deactivated');
      return data;
    }
  
    async update(
      jwtUserDTO: JwtUserDTO,
      id: string,
      updateProductSizeDto: UpdateProductSizeDto,
    ) {
      const { ...rest } = updateProductSizeDto;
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
      const data = await this.productSizeModel.destroy({
        where: { id: existData?.id, user_id: jwtUserDTO.id },
        cascade: true,
      });
  
      return data;
    }
  
    async checkExist(id: string) {
      const data = await this.productSizeModel.findOne({
        where: { id: id },
      });
      if (!data) throw new NotFoundException('Size Not Found');
      return data;
    }
}
