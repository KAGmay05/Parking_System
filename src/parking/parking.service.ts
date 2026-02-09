import { Injectable, NotFoundException } from '@nestjs/common';
import { ReservationInfoDto, ParkingSpotOccupancyDto, CreateParkingDto  } from './dto/create-parking.dto';

import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class ParkingService {
 constructor(private prisma: PrismaService ) {} 

 async getOccupancy(): Promise<ParkingSpotOccupancyDto[]> {
  const now = new Date();

  const spots = await this.prisma.parkingSpot.findMany({
    where: {
      isActive: true,
    },
    include: {
      reservations: {
        include: {
          client: true,
          vehicule: true,
        },
      },
    },
  });

  return spots.map(spot => {
    const occupied = spot.reservations.some(
      r => r.startTime <= now && r.endTime >= now,
    );

    const reservations: ReservationInfoDto[] = spot.reservations.map(r => ({
      id: r.id,
      startTime: r.startTime,
      endTime: r.endTime,
      clientId: r.clientId,
      clientName: r.client.name,
      vehicule: r.vehicule,
      vehiculeMatricule: r.vehicule.matricule,
    }));

    return {
      id: spot.id,
      occupied,
      reservations,
    };
  });
 }

 create( createParkingDto: CreateParkingDto ) {
  return this.prisma.parkingSpot.create({
    data: {
      occupied: createParkingDto.occupied,
    },
  });
 }

 findAll() {
  return this.prisma.parkingSpot.findMany({
    where: {
      isActive: true,
    }
  });
 }
 
 async findOne(id: number) {
   const parkingSpot = await this.prisma.parkingSpot.findFirst({
    where: { id,
      isActive: true,
     },
   });
  
   if(!parkingSpot) {
     throw new NotFoundException('Parking spot not found');
   }

   return parkingSpot;
 }

 async update(id: number, updateParkingDto: CreateParkingDto) {

  const parkingSpot = await this.prisma.parkingSpot.findFirst({
    where: { id,
      isActive: true,
     },
  });

  if(!parkingSpot) {
    throw new NotFoundException('Parking spot not found');
  }

  return this.prisma.parkingSpot.update({
    where: { id },
    data: {
      occupied: updateParkingDto.occupied,
    },
  });
 }

 async removeParkingSpot(id: number) {
  return this.prisma.$transaction(async (tx) => {
    const spot = await tx.parkingSpot.findFirst({
      where: {
        id,
        isActive: true,
      },
    });

    if (!spot) {
      throw new NotFoundException('Plaza no encontrada');
    }

    // Eliminar reservas activas de esa plaza
    await tx.reservation.deleteMany({
      where: {
        parkingSpotId: id,
      },
    });

    // Soft delete de la plaza
    return tx.parkingSpot.update({
      where: { id },
      data: {
        isActive: false,
        occupied: false,
      },
    });
  });
}

}
