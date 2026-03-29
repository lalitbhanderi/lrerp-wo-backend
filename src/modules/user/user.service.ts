import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { User } from 'src/models/user.model';
import { UserAuthenticateInterface } from './interfaces/userAuthenticate.interface';
import bcrypt from 'bcryptjs';
import { JwtUserDTO } from '../auth/dto/JwtUser.dto';
import { Op } from 'sequelize';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UserService {
  constructor(
    @InjectModel(User)
    private userModel: typeof User,
  ) {}

  async authenticate(userAuthenticateInterface: UserAuthenticateInterface) {
    const user = await this.userModel.findOne({
      attributes: ['id', 'name', 'email', 'password', 'is_active'],
      where: { email: userAuthenticateInterface.username },
      raw: true,
    });
    if (!user) {
      return false;
    }
    if (+user.is_active !== 1) {
      throw new ForbiddenException('Your account has been deactivated');
    }
    const isPasswordMatching = await bcrypt.compare(
      userAuthenticateInterface.password,
      user.password,
    );

    if (!isPasswordMatching) {
      return false;
    }
    user.password = '';
    return user;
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
    const { count, rows: users } = await this.userModel.findAndCountAll({
      where: {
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
      users,
    };
  }

  async findOne(jwtUserDTO: JwtUserDTO, id: string) {
    const data = await this.userModel.findOne({
      where: { id, is_active: true },
    });
    if (!data) throw new NotFoundException('The user has been deactivated');
    return data;
  }

  async update(id: string, updateUserDto: UpdateUserDto) {
    const { ...rest } = updateUserDto;
    const data = await this.checkExist(id);

    // Update main data
    await data.update({
      ...rest,
    });

    return data;
  }

  async checkExist(id: string) {
    const data = await this.userModel.findOne({
      where: { id: id },
    });
    if (!data) throw new NotFoundException('User Not Found');
    return data;
  }
}
