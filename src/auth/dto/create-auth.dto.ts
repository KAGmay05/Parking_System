import { IsString, IsNotEmpty } from "class-validator";

export class CreateAuthDto {
    @IsString()
    @IsNotEmpty()
    account: string;

    @IsString()
    @IsNotEmpty()
    password: string;
}
