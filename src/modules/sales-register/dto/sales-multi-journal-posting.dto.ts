import { IsNumber, IsOptional, IsString } from 'class-validator';

export class SalesMultiJournalPostingDto {
  @IsOptional()
  @IsString()
  id?: string;

  @IsOptional()
  @IsString()
  multi_jv_account_id: string;

  @IsOptional()
  @IsNumber()
  amount: number;
}
