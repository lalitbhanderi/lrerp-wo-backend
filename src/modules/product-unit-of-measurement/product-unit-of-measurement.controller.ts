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
import { CreateProductUnitOfMeasurementDto } from './dto/create-product-unit-of-measurement.dto';
import { UpdateProductUnitOfMeasurementDto } from './dto/update-product-unit-of-measurement.dto';
import { ProductUnitOfMeasurementService } from './product-unit-of-measurement.service';

@UseGuards(AuthGuard('jwt'))
@Controller()
export class ProductUnitOfMeasurementController {
  constructor(
    private readonly productUnitOfMeasurementService: ProductUnitOfMeasurementService,
  ) {}

  @Post()
  async create(
    @Body()
    createProductUnitOfMeasurementDto: CreateProductUnitOfMeasurementDto,
    @Request() req,
  ) {
    const data = await this.productUnitOfMeasurementService.create(
      createProductUnitOfMeasurementDto,
      req.user,
    );
    return new ResponseSuccess('Unit created successfully.', data);
  }

  @Get()
  async findAll(@Request() req, @Query('keyword') keyword: string) {
    const data = await this.productUnitOfMeasurementService.findAll(
      req.user,
      keyword,
    );
    return new ResponseSuccess('Categories.', data);
  }

  @Get(':id')
  async findOne(@Request() req, @Param('id') id: string) {
    const data = await this.productUnitOfMeasurementService.findOne(
      req.user,
      id,
    );
    return new ResponseSuccess('Unit.', data);
  }

  @Patch(':id')
  async update(
    @Request() req,
    @Param('id') id: string,
    @Body()
    updateProductUnitOfMeasurementDto: UpdateProductUnitOfMeasurementDto,
  ) {
    const data = await this.productUnitOfMeasurementService.update(
      req.user,
      id,
      updateProductUnitOfMeasurementDto,
    );
    return new ResponseSuccess('Unit.', data);
  }

  @Delete(':id')
  async remove(@Request() req, @Param('id') id: string) {
    const data = await this.productUnitOfMeasurementService.remove(
      req.user,
      id,
    );
    return new ResponseSuccess('Unit deleted successfully.', data);
  }
}
