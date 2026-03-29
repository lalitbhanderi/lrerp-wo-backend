import { IsNotEmpty, IsString } from "class-validator";

export class CreateAreaDto {
    @IsNotEmpty()
    @IsString()
    city_id: string;

    @IsNotEmpty()
    @IsString()
    state_id: string;

    @IsNotEmpty()
    @IsString()
    name: string;
}
