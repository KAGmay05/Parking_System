import { Vehicule } from "@prisma/client";
import { IsNumber, IsBoolean } from "class-validator";

export class ReservationInfoDto {
    id: number;
    startTime: Date;
    endTime: Date;
    clientId: number;
    clientName: string;
    vehicule: Vehicule;
    vehiculeMatricule: string;
}

export class ParkingSpotOccupancyDto {
    id: number;
    occupied: boolean;
    reservations: ReservationInfoDto[];
}

export class CreateParkingDto {

    @IsBoolean()
    occupied: boolean;
}