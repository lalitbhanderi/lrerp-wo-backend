import { IsBoolean, IsNumber, IsOptional, IsString } from 'class-validator';

export class SalesTransportDetailsDto {
  @IsOptional()
  @IsString()
  id?: string;

  @IsOptional()
  @IsString()
  type: string;

  @IsOptional()
  @IsString()
  mode: string;
  
  @IsOptional()
  @IsString()
  transport_id: string;

  @IsOptional()
  @IsString()
  vehicle_no: string;
  
  @IsOptional()
  @IsString()
  vehicle_type: string;

  @IsOptional()
  @IsString()
  from_pincode: string;
  
  @IsOptional()
  @IsString()
  to_pincode: string;

  @IsOptional()
  @IsNumber()
  distance_km: number;
  
  @IsOptional()
  @IsString()
  doc_id: string;

  @IsOptional()
  @IsString()
  doc_no: string;

  @IsOptional()
  @IsString()
  doc_date: string;

  @IsOptional()
  @IsBoolean()
  e_way_bill: boolean;
}
