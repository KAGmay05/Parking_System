import { IsEnum, IsString, IsEmail, IsInt, isString } from 'class-validator';
import { Role } from '@prisma/client';

export class CreateUserDto {

    @IsString()
    name: string;

    @IsString()
    account: string;

    @IsEmail()
    email: string;

    @IsString()
    password: string;

    @IsEnum(Role)
    role: Role;

    @IsString()
    phoneNumber: string;

}

