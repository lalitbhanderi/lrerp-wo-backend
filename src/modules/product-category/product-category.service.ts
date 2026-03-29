import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Op } from 'sequelize';
import { ProductCategories } from 'src/models/product-category.model';
import { User } from 'src/models/user.model';
import { JwtUserDTO } from '../auth/dto/JwtUser.dto';
import { CreateProductCategoryDto } from './dto/create-product-category.dto';
import { UpdateProductCategoryDto } from './dto/update-product-category.dto';

@Injectable()
export class ProductCategoryService {
  constructor(
    @InjectModel(ProductCategories)
    private productCategoriesModel: typeof ProductCategories,
    @InjectModel(User)
    private userModel: typeof User,
  ) {}

  async create(
    createProductCategoryDto: CreateProductCategoryDto,
    jwtUserDTO: JwtUserDTO,
  ) {
    const { ...rest } = createProductCategoryDto;

    const user = await this.userModel.findOne({
      where: {
        id: jwtUserDTO?.id,
      },
      raw: true,
    });
    if (!user) throw new NotFoundException('User not found');

    const data = await this.productCategoriesModel.create({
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
        name: { [Op.like]: `%${keyword}%` },
      };
    }
    const { rows: categories } =
      await this.productCategoriesModel.findAndCountAll({
        where: {
          [Op.and]: [{ user_id: jwtUserDTO.id }],
          ...optionalFilter,
        },
        order: [['createdAt', 'asc']],
      });
    return {
      categories,
    };
  }

  async findOne(jwtUserDTO: JwtUserDTO, id: string) {
    const data = await this.productCategoriesModel.findOne({
      where: { id, user_id: jwtUserDTO.id, is_active: true },
    });
    if (!data) throw new NotFoundException('The category has been deactivated');
    return data;
  }

  async update(
    jwtUserDTO: JwtUserDTO,
    id: string,
    updateProductCategoryDto: UpdateProductCategoryDto,
  ) {
    const { ...rest } = updateProductCategoryDto;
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
    const data = await this.productCategoriesModel.destroy({
      where: { id: existData?.id, user_id: jwtUserDTO.id },
      cascade: true,
    });

    return data;
  }

  async checkExist(id: string) {
    const data = await this.productCategoriesModel.findOne({
      where: { id: id },
    });
    if (!data) throw new NotFoundException('Category Not Found');
    return data;
  }
}
