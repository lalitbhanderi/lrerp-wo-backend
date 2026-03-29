import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  Request,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ResponseSuccess } from 'src/common/dto/response.dto';
import { CreateProductGroupDto } from './dto/create-product-group.dto';
import { UpdateProductGroupDto } from './dto/update-product-group.dto';
import { ProductGroupService } from './product-group.service';

@UseGuards(AuthGuard('jwt'))
@Controller()
export class ProductGroupController {
  constructor(private readonly productGroupService: ProductGroupService) {}

  @Post()
  async create(
    @Body() createProductGroupDto: CreateProductGroupDto,
    @Request() req,
  ) {
    const data = await this.productGroupService.create(
      createProductGroupDto,
      req.user,
    );
    return new ResponseSuccess('Group created successfully.', data);
  }

  @Get()
  async findAll(@Request() req, @Query('keyword') keyword: string) {
    const data = await this.productGroupService.findAll(req.user, keyword);
    return new ResponseSuccess('Groups.', data);
  }

  @Get(':id')
  async findOne(@Request() req, @Param('id') id: string) {
    const data = await this.productGroupService.findOne(req.user, id);
    return new ResponseSuccess('Group.', data);
  }

  @Patch(':id')
  async update(
    @Request() req,
    @Param('id') id: string,
    @Body() updateProductGroupDto: UpdateProductGroupDto,
  ) {
    const data = await this.productGroupService.update(
      req.user,
      id,
      updateProductGroupDto,
    );
    return new ResponseSuccess('Group.', data);
  }

  @Delete(':id')
  async remove(@Request() req, @Param('id') id: string) {
    const data = await this.productGroupService.remove(req.user, id);
    return new ResponseSuccess('Group deleted successfully.', data);
  }
}
