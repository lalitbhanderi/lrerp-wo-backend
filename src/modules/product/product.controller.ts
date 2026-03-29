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
import { ProductService } from './product.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { AuthGuard } from '@nestjs/passport';
import { IResponse } from 'src/common/interfaces/response.interface';
import { ResponseSuccess } from 'src/common/dto/response.dto';

@UseGuards(AuthGuard('jwt'))
@Controller()
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Post()
  async create(
    @Body() createProductDto: CreateProductDto,
    @Request() req,
  ): Promise<IResponse> {
    const data = await this.productService.create(createProductDto, req.user);
    return new ResponseSuccess('Product created successfully.', data);
  }

  @Get()
  async findAll(
    @Request() req,
    @Query('offset') offset: string,
    @Query('limit') limit: string,
    @Query('keyword') keyword: string,
  ) {
    const data = await this.productService.findAll(
      req.user,
      keyword,
      +offset,
      +limit,
    );
    return new ResponseSuccess('Products.', data);
  }

  @Get(':slug')
  async findOne(@Request() req, @Param('slug') slug: string) {
    const data = await this.productService.findOne(req.user, slug);
    return new ResponseSuccess('Product.', data);
  }

  @Patch(':slug')
  async update(
    @Request() req,
    @Param('slug') slug: string,
    @Body() updateProductDto: UpdateProductDto,
  ) {
    const data = await this.productService.update(
      req.user,
      slug,
      updateProductDto,
    );
    return new ResponseSuccess('Product.', data);
  }

  @Delete(':slug')
  async remove(@Request() req, @Param('slug') slug: string) {
    const data = await this.productService.remove(req.user, slug);
    return new ResponseSuccess('Product deleted successfully.', data);
  }
}
