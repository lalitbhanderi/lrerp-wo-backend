import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Op } from 'sequelize';
import { State } from 'src/models/state.model';
import { CreateStateDto } from './dto/create-state.dto';
import { UpdateStateDto } from './dto/update-state.dto';

@Injectable()
export class StateService {
  constructor(
    @InjectModel(State)
    private stateModel: typeof State
  ) {}

  async create(createStateDto: CreateStateDto) {
    const { ...rest } = createStateDto;

    const data = await this.stateModel.create({
      ...rest,
    });

    return data;
  }

  async findAll(
    keyword?: string,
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

    // If limit is not provided → fetch all data
  if (limit === undefined || limit === null) {
    const states = await this.stateModel.findAll({
      where: {
        ...optionalFilter,
      },
      order: [['createdAt', 'desc']],
    });

    return {
      count: states?.length,
      current_page: null,
      total_pages: 1,
      states,
    };
  }
  
    // Pagination case
  const { count, rows: states } = await this.stateModel.findAndCountAll({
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
      states,
    };
  }

  async findOne(id: string) {
    const data = await this.stateModel.findOne({
      where: { id, is_active: true },
    });
    if (!data) throw new NotFoundException('The state has been deactivated');
    return data;
  }

  async update(
    id: string,
    updateStateDto: UpdateStateDto,
  ) {
    const { ...rest } = updateStateDto;
    const data = await this.checkExist(id);

    // Update main data
    await data.update({
      ...rest,
    });

    return data;
  }

  async remove(id: string) {
    const existData = await this.checkExist(id);
    const data = await this.stateModel.destroy({
      where: { id: existData?.id },
      cascade: true,
    });

    return data;
  }

  async checkExist(id: string) {
    const data = await this.stateModel.findOne({
      where: { id: id },
    });
    if (!data) throw new NotFoundException('State Not Found');
    return data;
  }
}
