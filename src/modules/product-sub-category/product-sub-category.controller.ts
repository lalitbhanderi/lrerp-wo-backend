import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Request,
  Query,
} from '@nestjs/common';
import { ProductSubCategoryService } from './product-sub-category.service';
import { CreateProductSubCategoryDto } from './dto/create-product-sub-category.dto';
import { UpdateProductSubCategoryDto } from './dto/update-product-sub-category.dto';
import { AuthGuard } from '@nestjs/passport';
import { ResponseSuccess } from 'src/common/dto/response.dto';

@UseGuards(AuthGuard('jwt'))
@Controller()
export class ProductSubCategoryController {
  constructor(
    private readonly productSubCategoryService: ProductSubCategoryService,
  ) {}

  @Post()
  async create(
    @Body() createProductSubCategoryDto: CreateProductSubCategoryDto,
    @Request() req,
  ) {
    const data = await this.productSubCategoryService.create(
      createProductSubCategoryDto,
      req.user,
    );
    return new ResponseSuccess('Sub category created successfully.', data);
  }

  @Get()
  async findAll(
    @Request() req,
    @Query('keyword') keyword: string,
    @Query('category') category: string,
  ) {
    const data = await this.productSubCategoryService.findAll(
      req.user,
      keyword,
      category,
    );
    return new ResponseSuccess('Sub categories.', data);
  }

  @Get(':id')
  async findOne(@Request() req, @Param('id') id: string) {
    const data = await this.productSubCategoryService.findOne(req.user, id);
    return new ResponseSuccess('Sub category.', data);
  }

  @Patch(':id')
  async update(
    @Request() req,
    @Param('id') id: string,
    @Body() updateProductSubCategoryDto: UpdateProductSubCategoryDto,
  ) {
    const data = await this.productSubCategoryService.update(
      req.user,
      id,
      updateProductSubCategoryDto,
    );
    return new ResponseSuccess('Sub category.', data);
  }

  @Delete(':id')
  async remove(@Request() req, @Param('id') id: string) {
    const data = await this.productSubCategoryService.remove(req.user, id);
    return new ResponseSuccess('Sub category deleted successfully.', data);
  }
}
