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
import { CityService } from './city.service';
import { CreateCityDto } from './dto/create-city.dto';
import { UpdateCityDto } from './dto/update-city.dto';

@UseGuards(AuthGuard('jwt'))
@Controller()
export class CityController {
  constructor(private readonly cityService: CityService) {}

  @Post()
  async create(@Body() createCityDto: CreateCityDto) {
    const data = await this.cityService.create(createCityDto);
    return new ResponseSuccess('City created successfully.', data);
  }

  @Get()
  async findAll(
    @Query('state') state?: string,
    @Query('offset') offset?: string,
    @Query('limit') limit?: string,
    @Query('keyword') keyword?: string,
  ) {
    const data = await this.cityService.findAll(
      keyword,
      state,
      offset ? +offset : undefined,
      limit ? +limit : undefined,
    );
    return new ResponseSuccess('Cities.', data);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const data = await this.cityService.findOne(id);
    return new ResponseSuccess('City.', data);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateCityDto: UpdateCityDto) {
    const data = await this.cityService.update(id, updateCityDto);
    return new ResponseSuccess('City.', data);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    const data = await this.cityService.remove(id);
    return new ResponseSuccess('City deleted successfully.', data);
  }
}
