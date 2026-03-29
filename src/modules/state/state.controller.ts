import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ResponseSuccess } from 'src/common/dto/response.dto';
import { CreateStateDto } from './dto/create-state.dto';
import { UpdateStateDto } from './dto/update-state.dto';
import { StateService } from './state.service';

@UseGuards(AuthGuard('jwt'))
@Controller()
export class StateController {
  constructor(private readonly stateService: StateService) {}
  
  @Post()
  async create(@Body() createStateDto: CreateStateDto) {
    const data = await this.stateService.create(createStateDto);
    return new ResponseSuccess('State created successfully.', data);
  }

  @Get()
  async findAll(
    @Query('offset') offset?: string,
    @Query('limit') limit?: string,
    @Query('keyword') keyword?: string,
  ) {
    const data = await this.stateService.findAll(
      keyword,
      offset ? +offset : undefined,
      limit ? +limit : undefined,
    );
    return new ResponseSuccess('States.', data);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const data = await this.stateService.findOne(id);
    return new ResponseSuccess('State.', data);
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() updateStateDto: UpdateStateDto,
  ) {
    const data = await this.stateService.update(
      id,
      updateStateDto,
    );
    return new ResponseSuccess('State.', data);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    const data = await this.stateService.remove(id);
    return new ResponseSuccess('State deleted successfully.', data);
  }
}
