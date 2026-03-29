import { IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class SalesAddLessDto {
  @IsOptional()
  @IsString()
  id?: string;

  @IsOptional()
  @IsString()
  description: string;

  @IsOptional()
  @IsNumber()
  percent: number;

  @IsOptional()
  @IsNumber()
  amount: number;
}
