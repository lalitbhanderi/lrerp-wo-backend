import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Op } from 'sequelize';
import { ProductUnitOfMeasurement } from 'src/models/product-unit-of-measurement.model';
import { JwtUserDTO } from '../auth/dto/JwtUser.dto';
import { CreateProductUnitOfMeasurementDto } from './dto/create-product-unit-of-measurement.dto';
import { UpdateProductUnitOfMeasurementDto } from './dto/update-product-unit-of-measurement.dto';

@Injectable()
export class ProductUnitOfMeasurementService {
  constructor(
    @InjectModel(ProductUnitOfMeasurement)
    private productUnitOfMeasurement: typeof ProductUnitOfMeasurement
  ) {}

  async create(
    createProductUnitOfMeasurementDto: CreateProductUnitOfMeasurementDto,
    jwtUserDTO: JwtUserDTO,
  ) {
    const { ...rest } = createProductUnitOfMeasurementDto;

    const data = await this.productUnitOfMeasurement.create({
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
      await this.productUnitOfMeasurement.findAndCountAll({
        where: {
          // [Op.and]: [{ user_id: jwtUserDTO.id }],
          ...optionalFilter,
        },
        order: [['createdAt', 'asc']],
      });
    return {
      categories,
    };
  }

  async findOne(jwtUserDTO: JwtUserDTO, id: string) {
    const data = await this.productUnitOfMeasurement.findOne({
      where: { id, user_id: jwtUserDTO.id, is_active: true },
    });
    if (!data) throw new NotFoundException('The unit has been deactivated');
    return data;
  }

  async update(
    jwtUserDTO: JwtUserDTO,
    id: string,
    updateProductUnitOfMeasurementDto: UpdateProductUnitOfMeasurementDto,
  ) {
    const { ...rest } = updateProductUnitOfMeasurementDto;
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
    const data = await this.productUnitOfMeasurement.destroy({
      where: { id: existData?.id, user_id: jwtUserDTO.id },
      cascade: true,
    });

    return data;
  }

  async checkExist(id: string) {
    const data = await this.productUnitOfMeasurement.findOne({
      where: { id: id },
    });
    if (!data) throw new NotFoundException('Unit Not Found');
    return data;
  }
}
