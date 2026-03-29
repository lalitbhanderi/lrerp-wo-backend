import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Op } from 'sequelize';
import { Area } from 'src/models/area.model';
import { CreateAreaDto } from './dto/create-area.dto';
import { UpdateAreaDto } from './dto/update-area.dto';
import { City } from 'src/models/city.model';
import { State } from 'src/models/state.model';

@Injectable()
export class AreaService {
  constructor(
    @InjectModel(Area)
    private areaModel: typeof Area,
  ) {}

  async create(createAreaDto: CreateAreaDto) {
    const { ...rest } = createAreaDto;

    const data = await this.areaModel.create({
      ...rest,
    });

    return data;
  }

  async findAll(
    keyword?: string,
    city?: string,
    offset?: number,
    limit?: number,
  ) {
    let optionalFilter = {};
    if (keyword) {
      optionalFilter = {
        ...optionalFilter,
        name: { [Op.iLike]: `%${keyword}%` },
      };
    }
    if (city) {
      optionalFilter = {
        ...optionalFilter,
        city_id: city,
      };
    }

    // If limit is not provided → fetch all data
    if (limit === undefined || limit === null) {
      const areas = await this.areaModel.findAll({
        include: [
          { model: City, attributes: ['id', 'name'] },
          { model: State, attributes: ['id', 'name', 'state_code'] },
        ],
        where: {
          ...optionalFilter,
        },
        order: [['createdAt', 'desc']],
      });

      return {
        count: areas?.length,
        current_page: null,
        total_pages: 1,
        areas,
      };
    }

    // Pagination case
    const { count, rows: areas } = await this.areaModel.findAndCountAll({
      include: [
        { model: City, attributes: ['id', 'name'] },
        { model: State, attributes: ['id', 'name', 'state_code'] },
      ],
      where: {
        ...optionalFilter,
      },
      order: [['createdAt', 'desc']],
      offset: offset ? offset * limit : 0,
      limit: limit,
    });

    return {
      count: count,
      current_page: offset ?? 0,
      total_pages: Math.ceil(count / limit),
      areas,
    };
  }

  async findOne(id: string) {
    const data = await this.areaModel.findOne({
      include: [
        { model: City, attributes: ['id', 'name'] },
        { model: State, attributes: ['id', 'name', 'state_code'] },
      ],
      where: { id, is_active: true },
    });
    if (!data) throw new NotFoundException('The area has been deactivated');
    return data;
  }

  async update(id: string, updateAreaDto: UpdateAreaDto) {
    const { ...rest } = updateAreaDto;
    const data = await this.checkExist(id);

    // Update main data
    await data.update({
      ...rest,
    });

    return data;
  }

  async remove(id: string) {
    const existData = await this.checkExist(id);
    const data = await this.areaModel.destroy({
      where: { id: existData?.id },
      cascade: true,
    });

    return data;
  }

  async checkExist(id: string) {
    const data = await this.areaModel.findOne({
      where: { id: id },
    });
    if (!data) throw new NotFoundException('City Not Found');
    return data;
  }
}
