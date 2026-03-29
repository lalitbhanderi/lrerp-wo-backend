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
import { SalesRegisterService } from './sales-register.service';
import { CreateSalesRegisterDto } from './dto/create-sales-register.dto';
import { UpdateSalesRegisterDto } from './dto/update-sales-register.dto';
import { AuthGuard } from '@nestjs/passport';
import { IResponse } from 'src/common/interfaces/response.interface';
import { ResponseSuccess } from 'src/common/dto/response.dto';

@UseGuards(AuthGuard('jwt'))
@Controller()
export class SalesRegisterController {
  constructor(private readonly salesRegisterService: SalesRegisterService) {}

  @Post()
  async create(
    @Body() createSalesRegisterDto: CreateSalesRegisterDto,
    @Request() req,
  ): Promise<IResponse> {
    const data = await this.salesRegisterService.create(
      createSalesRegisterDto,
      req.user,
    );
    return new ResponseSuccess(
      'Sales register has been created successfully.',
      data,
    );
  }

  @Get()
  async findAll(
    @Request() req,
    @Query('offset') offset: string,
    @Query('limit') limit: string,
    @Query('keyword') keyword: string,
  ) {
    const data = await this.salesRegisterService.findAll(
      req.user,
      keyword,
      +offset,
      +limit,
    );
    return new ResponseSuccess('Sales register.', data);
  }

  @Get(':id')
  async findOne(@Request() req, @Param('id') id: string) {
    const data = await this.salesRegisterService.findOne(req.user, id);
    return new ResponseSuccess('Sales register.', data);
  }

  @Get('invoice/:id')
  async generateInvoice(@Request() req, @Param('id') id: string) {
    const invoice = await this.salesRegisterService.generateInvoice(
      req.user,
      id,
    );
    return new ResponseSuccess('Invoice', invoice);
  }

  @Patch(':slug')
  async update(
    @Request() req,
    @Param('slug') slug: string,
    @Body() updateSalesRegisterDto: UpdateSalesRegisterDto,
  ) {
    const data = await this.salesRegisterService.update(
      req.user,
      slug,
      updateSalesRegisterDto,
    );
    return new ResponseSuccess('Sales register.', data);
  }

  @Delete(':slug')
  async remove(@Request() req, @Param('slug') slug: string) {
    const data = await this.salesRegisterService.remove(req.user, slug);
    return new ResponseSuccess('Sales register deleted successfully.', data);
  }
}
