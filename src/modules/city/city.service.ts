import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { City } from 'src/models/city.model';
import { CreateCityDto } from './dto/create-city.dto';
import { UpdateCityDto } from './dto/update-city.dto';
import { Op } from 'sequelize';
import { State } from 'src/models/state.model';

@Injectable()
export class CityService {
  constructor(
    @InjectModel(City)
    private cityModel: typeof City,
    @InjectModel(State)
    private stateModel: typeof State,
  ) {}

  async create(createCityDto: CreateCityDto) {
    const { ...rest } = createCityDto;

    const data = await this.cityModel.create({
      ...rest,
    });

    return data;
  }

  async findAll(
    keyword?: string,
    state?: string,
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

    if (state) {
      optionalFilter = {
        ...optionalFilter,
        state_id: state,
      };
    }

    // If limit is not provided → fetch all data
    if (limit === undefined || limit === null) {
      const cities = await this.cityModel.findAll({
        where: {
          ...optionalFilter,
        },
        include: [
          {
            model: this.stateModel,
          },
        ],
        order: [['createdAt', 'desc']],
      });

      return {
        count: cities?.length,
        current_page: null,
        total_pages: 1,
        cities,
      };
    }

    // Pagination case
    const { count, rows: cities } = await this.cityModel.findAndCountAll({
      where: {
        ...optionalFilter,
      },
      include: [
        {
          model: this.stateModel,
        },
      ],
      order: [['createdAt', 'desc']],
      offset: offset ? offset * limit : 0,
      limit: limit,
    });

    return {
      count: count,
      current_page: offset ?? 0,
      total_pages: Math.ceil(count / limit),
      cities,
    };
  }

  async findOne(id: string) {
    const data = await this.cityModel.findOne({
      where: { id, is_active: true },
    });
    if (!data) throw new NotFoundException('The city has been deactivated');
    return data;
  }

  async update(id: string, updateCityDto: UpdateCityDto) {
    const { ...rest } = updateCityDto;
    const data = await this.checkExist(id);

    // Update main data
    await data.update({
      ...rest,
    });

    return data;
  }

  async remove(id: string) {
    const existData = await this.checkExist(id);
    const data = await this.cityModel.destroy({
      where: { id: existData?.id },
      cascade: true,
    });

    return data;
  }

  async checkExist(id: string) {
    const data = await this.cityModel.findOne({
      where: { id: id },
    });
    if (!data) throw new NotFoundException('City Not Found');
    return data;
  }
}
