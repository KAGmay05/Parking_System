import { IsString, IsOptional } from 'class-validator';

export class UpdateVehiculeDto {
  @IsOptional()
  @IsString()
  plate?: string;
}
