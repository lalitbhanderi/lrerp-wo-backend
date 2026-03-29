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
import { AccountService } from './account.service';
import { CreateAccountDto } from './dto/create-account.dto';
import { UpdateAccountDto } from './dto/update-account.dto';

@UseGuards(AuthGuard('jwt'))
@Controller()
export class AccountController {
  constructor(private readonly accountService: AccountService) {}

  @Post()
  async create(@Body() createAccountDto: CreateAccountDto, @Request() req) {
    const data = await this.accountService.create(createAccountDto, req.user);
    return new ResponseSuccess('Account created successfully.', data);
  }

  @Get()
  async findAll(
    @Request() req,
    @Query('offset') offset: string,
    @Query('limit') limit: string,
    @Query('keyword') keyword: string,
  ) {
    const data = await this.accountService.findAll(
      req.user,
      keyword,
      +offset,
      +limit,
    );
    return new ResponseSuccess('Accounts.', data);
  }

  @Get(':id')
  async findOne(@Request() req, @Param('id') id: string) {
    const data = await this.accountService.findOne(req.user, id);
    return new ResponseSuccess('Account.', data);
  }

  @Patch(':id')
  async update(
    @Request() req,
    @Param('id') id: string,
    @Body() updateAccountDto: UpdateAccountDto,
  ) {
    const data = await this.accountService.update(
      req.user,
      id,
      updateAccountDto,
    );
    return new ResponseSuccess('Account.', data);
  }

  @Delete(':id')
  async remove(@Request() req, @Param('id') id: string) {
    const data = await this.accountService.remove(req.user, id);
    return new ResponseSuccess('Account deleted successfully.', data);
  }
}
