import { IsDateString, IsInt } from 'class-validator';

export class CreateReservationDto {

    @IsInt()
    vehiculeId: number;

    @IsDateString()
    startTime: string;

    @IsDateString()
    endTime: string;
    
}
