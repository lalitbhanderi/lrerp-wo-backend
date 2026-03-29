import { Body, Controller, Delete, Get, Param, Patch, Post, Query, Request, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ResponseSuccess } from 'src/common/dto/response.dto';
import { CreateSalesTransportDto } from './dto/create-sales-transport.dto';
import { UpdateSalesTransportDto } from './dto/update-sales-transport.dto';
import { SalesTransportService } from './sales-transport.service';

@UseGuards(AuthGuard('jwt'))
@Controller()
export class SalesTransportController {
  constructor(private readonly salesTransportService: SalesTransportService) {}

  
  @Post()
  async create(@Body() createSalesTransportDto: CreateSalesTransportDto, @Request() req) {
    const data = await this.salesTransportService.create(createSalesTransportDto, req.user);
    return new ResponseSuccess('Transport created successfully.', data);
  }

  @Get()
  async findAll(
    @Request() req,
    @Query('offset') offset: string,
    @Query('limit') limit: string,
    @Query('keyword') keyword: string,
  ) {
    const data = await this.salesTransportService.findAll(
      req.user,
      keyword,
      +offset,
      +limit,
    );
    return new ResponseSuccess('Transports.', data);
  }

  @Get(':id')
  async findOne(@Request() req, @Param('id') id: string) {
    const data = await this.salesTransportService.findOne(req.user, id);
    return new ResponseSuccess('Transport.', data);
  }

  @Patch(':id')
  async update(
    @Request() req,
    @Param('id') id: string,
    @Body() updateSalesTransportDto: UpdateSalesTransportDto,
  ) {
    const data = await this.salesTransportService.update(
      req.user,
      id,
      updateSalesTransportDto,
    );
    return new ResponseSuccess('Transport.', data);
  }

  @Delete(':id')
  async remove(@Request() req, @Param('id') id: string) {
    const data = await this.salesTransportService.remove(req.user, id);
    return new ResponseSuccess('Transport deleted successfully.', data);
  }
}
