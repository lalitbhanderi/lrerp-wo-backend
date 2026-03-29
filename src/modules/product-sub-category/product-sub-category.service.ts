import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Op } from 'sequelize';
import { ProductSubCategories } from 'src/models/product-sub-category.model';
import { JwtUserDTO } from '../auth/dto/JwtUser.dto';
import { CreateProductSubCategoryDto } from './dto/create-product-sub-category.dto';
import { UpdateProductSubCategoryDto } from './dto/update-product-sub-category.dto';

@Injectable()
export class ProductSubCategoryService {
  constructor(
    @InjectModel(ProductSubCategories)
    private productSubCategoriesModel: typeof ProductSubCategories,
  ) {}

  async create(
    createProductSubCategoryDto: CreateProductSubCategoryDto,
    jwtUserDTO: JwtUserDTO,
  ) {
    const { ...rest } = createProductSubCategoryDto;

    const data = await this.productSubCategoriesModel.create({
      user_id: jwtUserDTO.id,
      ...rest,
    });

    return data;
  }

  async findAll(jwtUserDTO: JwtUserDTO, keyword?: string, category?: string) {
    let optionalFilter = {};
    if (keyword) {
      optionalFilter = {
        ...optionalFilter,
        description: { [Op.like]: `%${keyword}%` },
      };
    }
    if (category) {
      optionalFilter = {
        ...optionalFilter,
        category_id: category,
      };
    }

    const { rows: sub_categories } =
      await this.productSubCategoriesModel.findAndCountAll({
        where: {
          [Op.and]: [{ user_id: jwtUserDTO.id }],
          ...optionalFilter,
        },
        order: [['createdAt', 'asc']],
      });
    return {
      sub_categories,
    };
  }

  async findOne(jwtUserDTO: JwtUserDTO, id: string) {
    const data = await this.productSubCategoriesModel.findOne({
      where: { id, user_id: jwtUserDTO.id, is_active: true },
    });
    if (!data)
      throw new NotFoundException('The sub category has been deactivated');
    return data;
  }

  async update(
    jwtUserDTO: JwtUserDTO,
    id: string,
    updateProductSubCategoryDto: UpdateProductSubCategoryDto,
  ) {
    const { ...rest } = updateProductSubCategoryDto;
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
    const data = await this.productSubCategoriesModel.destroy({
      where: { id: existData?.id, user_id: jwtUserDTO.id },
      cascade: true,
    });

    return data;
  }

  async checkExist(id: string) {
    const data = await this.productSubCategoriesModel.findOne({
      where: { id: id },
    });
    if (!data) throw new NotFoundException('Sub category Not Found');
    return data;
  }
}
