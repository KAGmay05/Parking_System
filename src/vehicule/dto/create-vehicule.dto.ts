import { IsString, IsNotEmpty, IsInt } from 'class-validator';

export class CreateVehiculeDto {
  @IsString()
  @IsNotEmpty()
  plate: string;
}
