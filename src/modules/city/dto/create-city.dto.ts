import { IsNotEmpty, IsString } from "class-validator";

export class CreateCityDto {
    @IsNotEmpty()
    @IsString()
    state_id: string;

    @IsNotEmpty()
    @IsString()
    name: string;
}
