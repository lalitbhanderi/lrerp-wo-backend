import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request, Query } from '@nestjs/common';
import { ProductSizeService } from './product-size.service';
import { CreateProductSizeDto } from './dto/create-product-size.dto';
import { UpdateProductSizeDto } from './dto/update-product-size.dto';
import { AuthGuard } from '@nestjs/passport';
import { ResponseSuccess } from 'src/common/dto/response.dto';

@UseGuards(AuthGuard('jwt'))
@Controller()
export class ProductSizeController {
  constructor(private readonly productSizeService: ProductSizeService) {}

   @Post()
    async create(
      @Body() createProductSizeDto: CreateProductSizeDto,
      @Request() req,
    ) {
      const data = await this.productSizeService.create(
        createProductSizeDto,
        req.user,
      );
      return new ResponseSuccess('Size created successfully.', data);
    }
  
    @Get()
    async findAll(@Request() req, @Query('keyword') keyword: string) {
      const data = await this.productSizeService.findAll(req.user, keyword);
      return new ResponseSuccess('Sizes.', data);
    }
  
    @Get(':id')
    async findOne(@Request() req, @Param('id') id: string) {
      const data = await this.productSizeService.findOne(req.user, id);
      return new ResponseSuccess('Size.', data);
    }
  
    @Patch(':id')
    async update(
      @Request() req,
      @Param('id') id: string,
      @Body() updateProductSizeDto: UpdateProductSizeDto,
    ) {
      const data = await this.productSizeService.update(
        req.user,
        id,
        updateProductSizeDto,
      );
      return new ResponseSuccess('Size.', data);
    }
  
    @Delete(':id')
    async remove(@Request() req, @Param('id') id: string) {
      const data = await this.productSizeService.remove(req.user, id);
      return new ResponseSuccess('Size deleted successfully.', data);
    }
}
