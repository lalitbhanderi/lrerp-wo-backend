import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Query,
  Request,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

import { ResponseSuccess } from 'src/common/dto/response.dto';
import { IResponse } from 'src/common/interfaces/response.interface';
import { UserService } from './user.service';
import { UpdateUserDto } from './dto/update-user.dto';

@UseGuards(AuthGuard('jwt'))
@Controller()
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  async findAll(
    @Request() req,
    @Query('offset') offset: string,
    @Query('limit') limit: string,
    @Query('keyword') keyword: string,
  ) {
    const data = await this.userService.findAll(
      req.user,
      keyword,
      +offset,
      +limit,
    );
    return new ResponseSuccess('Users.', data);
  }

  @Get(':id')
  async findOne(@Request() req, @Param('id') id: string) {
    const data = await this.userService.findOne(req.user, id);
    return new ResponseSuccess('User.', data);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    const data = await this.userService.update(id, updateUserDto);
    return new ResponseSuccess('User.', data);
  }
}
