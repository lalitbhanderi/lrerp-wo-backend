import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Op } from 'sequelize';
import { ProductGroup } from 'src/models/product-group.model';
import { User } from 'src/models/user.model';
import { JwtUserDTO } from '../auth/dto/JwtUser.dto';
import { CreateProductGroupDto } from './dto/create-product-group.dto';
import { UpdateProductGroupDto } from './dto/update-product-group.dto';

@Injectable()
export class ProductGroupService {
  constructor(
    @InjectModel(ProductGroup)
    private productGroupModel: typeof ProductGroup,
  ) {}

  async create(
    createProductGroupDto: CreateProductGroupDto,
    jwtUserDTO: JwtUserDTO,
  ) {
    const { ...rest } = createProductGroupDto;

    const data = await this.productGroupModel.create({
      user_id: jwtUserDTO.id,
      ...rest,
    });

    return data;
  }

  async findAll(jwtUserDTO: JwtUserDTO, keyword: string) {
    let optionalFilter = {};
    if (keyword) {
      optionalFilter = {
        ...optionalFilter,
        description: { [Op.like]: `%${keyword}%` },
      };
    }
    const { rows: groups } = await this.productGroupModel.findAndCountAll({
      where: {
        [Op.and]: [{ user_id: jwtUserDTO.id }],
        ...optionalFilter,
      },
      order: [['description', 'asc']],
    });
    return {
      groups,
    };
  }

  async findOne(jwtUserDTO: JwtUserDTO, id: string) {
    const data = await this.productGroupModel.findOne({
      where: { id, user_id: jwtUserDTO.id, is_active: true },
    });
    if (!data) throw new NotFoundException('The group has been deactivated');
    return data;
  }

  async update(
    jwtUserDTO: JwtUserDTO,
    id: string,
    updateProductGroupDto: UpdateProductGroupDto,
  ) {
    const { ...rest } = updateProductGroupDto;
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
    const data = await this.productGroupModel.destroy({
      where: { id: existData?.id, user_id: jwtUserDTO.id },
      cascade: true,
    });

    return data;
  }

  async checkExist(id: string) {
    const data = await this.productGroupModel.findOne({
      where: { id: id },
    });
    if (!data) throw new NotFoundException('Group Not Found');
    return data;
  }
}
