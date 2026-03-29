import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ResponseSuccess } from 'src/common/dto/response.dto';
import { AreaService } from './area.service';
import { CreateAreaDto } from './dto/create-area.dto';
import { UpdateAreaDto } from './dto/update-area.dto';

@UseGuards(AuthGuard('jwt'))
@Controller()
export class AreaController {
  constructor(private readonly areaService: AreaService) {}

  @Post()
  async create(@Body() createAreaDto: CreateAreaDto) {
    const data = await this.areaService.create(createAreaDto);
    return new ResponseSuccess('Area created successfully.', data);
  }

  @Get()
  async findAll(
    @Query('offset') offset?: string,
    @Query('limit') limit?: string,
    @Query('keyword') keyword?: string,
    @Query('city') city?: string,
  ) {
    const data = await this.areaService.findAll(
      keyword,
      city,
      offset ? +offset : undefined,
      limit ? +limit : undefined,
    );
    return new ResponseSuccess('Areas.', data);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const data = await this.areaService.findOne(id);
    return new ResponseSuccess('Area.', data);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateAreaDto: UpdateAreaDto) {
    const data = await this.areaService.update(id, updateAreaDto);
    return new ResponseSuccess('Area.', data);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    const data = await this.areaService.remove(id);
    return new ResponseSuccess('Area deleted successfully.', data);
  }
}
