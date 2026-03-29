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
import { CompanyService } from './company.service';
import { CreateCompanyDto } from './dto/create-company.dto';
import { UpdateCompanyDto } from './dto/update-company.dto';

@UseGuards(AuthGuard('jwt'))
@Controller()
export class CompanyController {
  constructor(private readonly companyService: CompanyService) {}

  @Post()
  async create(@Body() createCompanyDto: CreateCompanyDto, @Request() req) {
    const data = await this.companyService.create(createCompanyDto, req.user);
    return new ResponseSuccess('Company created successfully.', data);
  }

  @Get()
  async findAll(
    @Request() req,
    @Query('keyword') keyword: string,
  ) {
    const data = await this.companyService.findAll(
      req.user,
      keyword,
    );
    return new ResponseSuccess('Companies.', data);
  }

  @Get(':id')
  async findOne(@Request() req, @Param('id') id: string) {
    const data = await this.companyService.findOne(req.user, id);
    return new ResponseSuccess('Company.', data);
  }

  @Patch(':id')
  async update(
    @Request() req,
    @Param('id') id: string,
    @Body() updateCompanyDto: UpdateCompanyDto,
  ) {
    const data = await this.companyService.update(
      req.user,
      id,
      updateCompanyDto,
    );
    return new ResponseSuccess('Company.', data);
  }

  @Delete(':id')
  async remove(@Request() req, @Param('id') id: string) {
    const data = await this.companyService.remove(req.user, id);
    return new ResponseSuccess('Company deleted successfully.', data);
  }
}
