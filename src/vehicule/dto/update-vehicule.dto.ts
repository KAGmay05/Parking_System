import { IsString, IsOptional } from 'class-validator';

export class UpdateVehiculeDto {
  @IsOptional()
  @IsString()
  matricule?: string;
}
