import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request, Query } from '@nestjs/common';
import { AddressService } from './address.service';
import { CreateAddressDto } from './dto/create-address.dto';
import { UpdateAddressDto } from './dto/update-address.dto';
import { AuthGuard } from '@nestjs/passport';
import { ResponseSuccess } from 'src/common/dto/response.dto';

@UseGuards(AuthGuard('jwt'))
@Controller()
export class AddressController {
  constructor(private readonly addressService: AddressService) {}

  @Post()
    async create(@Body() createAddressDto: CreateAddressDto, @Request() req) {
      const data = await this.addressService.create(createAddressDto, req.user);
      return new ResponseSuccess('Record created successfully.', data);
    }
  
    @Get()
    async findAll(
      @Request() req,
      @Query('offset') offset: string,
      @Query('limit') limit: string,
      @Query('keyword') keyword: string,
    ) {
      const data = await this.addressService.findAll(
        req.user,
        keyword,
        +offset,
        +limit,
      );
      return new ResponseSuccess('Records.', data);
    }
  
    @Get(':id')
    async findOne(@Request() req, @Param('id') id: string) {
      const data = await this.addressService.findOne(req.user, id);
      return new ResponseSuccess('Record.', data);
    }
  
    @Patch(':id')
    async update(
      @Request() req,
      @Param('id') id: string,
      @Body() updateAddressDto: UpdateAddressDto,
    ) {
      const data = await this.addressService.update(
        req.user,
        id,
        updateAddressDto,
      );
      return new ResponseSuccess('Record.', data);
    }
  
    @Delete(':id')
    async remove(@Request() req, @Param('id') id: string) {
      const data = await this.addressService.remove(req.user, id);
      return new ResponseSuccess('Record deleted successfully.', data);
    }
}
