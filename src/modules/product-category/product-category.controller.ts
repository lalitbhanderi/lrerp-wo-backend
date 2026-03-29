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
import { CreateProductCategoryDto } from './dto/create-product-category.dto';
import { UpdateProductCategoryDto } from './dto/update-product-category.dto';
import { ProductCategoryService } from './product-category.service';

@UseGuards(AuthGuard('jwt'))
@Controller()
export class ProductCategoryController {
  constructor(
    private readonly productCategoryService: ProductCategoryService,
  ) {}

  @Post()
  async create(
    @Body() createProductCategoryDto: CreateProductCategoryDto,
    @Request() req,
  ) {
    const data = await this.productCategoryService.create(
      createProductCategoryDto,
      req.user,
    );
    return new ResponseSuccess('Category created successfully.', data);
  }

  @Get()
  async findAll(@Request() req, @Query('keyword') keyword: string) {
    const data = await this.productCategoryService.findAll(req.user, keyword);
    return new ResponseSuccess('Categories.', data);
  }

  @Get(':id')
  async findOne(@Request() req, @Param('id') id: string) {
    const data = await this.productCategoryService.findOne(req.user, id);
    return new ResponseSuccess('Category.', data);
  }

  @Patch(':id')
  async update(
    @Request() req,
    @Param('id') id: string,
    @Body() updateProductCategoryDto: UpdateProductCategoryDto,
  ) {
    const data = await this.productCategoryService.update(
      req.user,
      id,
      updateProductCategoryDto,
    );
    return new ResponseSuccess('Category.', data);
  }

  @Delete(':id')
  async remove(@Request() req, @Param('id') id: string) {
    const data = await this.productCategoryService.remove(req.user, id);
    return new ResponseSuccess('Category deleted successfully.', data);
  }
}
