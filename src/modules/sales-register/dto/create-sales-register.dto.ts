import { Type } from 'class-transformer';
import { IsArray, IsNotEmpty, IsString, ValidateNested } from 'class-validator';
import { IsCompanyIdValid } from 'src/common/validators/is-company-id-valid.validator';
import { SalesAddLessDto } from './sales-add-less.dto';
import { SalesItemsDto } from './sales-items.dto';
import { SalesMultiJournalPostingDto } from './sales-multi-journal-posting.dto';
import { SalesTransportDetailsDto } from './sales-transport-details.dto';

export class CreateSalesRegisterDto {
  @IsNotEmpty()
  @IsString()
  @IsCompanyIdValid({ message: 'Invalid company ID' })
  company_id: string;

  @IsNotEmpty()
  @IsString()
  register_type: string;

  @IsNotEmpty()
  @IsString()
  nature: string;

  @IsNotEmpty()
  @IsString()
  invoice_type: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => SalesItemsDto)
  sales_items: SalesItemsDto[];

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => SalesAddLessDto)
  add_less_details: SalesAddLessDto[];

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => SalesMultiJournalPostingDto)
  multi_journal_posting: SalesMultiJournalPostingDto[];

  @ValidateNested()
  @Type(() => SalesTransportDetailsDto)
  transport_details: SalesTransportDetailsDto;
}
