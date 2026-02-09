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

    const reservations: ReservationInfoDto[] = spot.reservations.map(r => ({
      id: r.id,
      startTime: r.startTime,
      endTime: r.endTime,
      clientId: r.clientId,
      clientName: r.client.name,
      vehicule: r.vehicule,
      vehiculePlate: r.vehicule.plate,
    }));

    return {
      id: spot.id,
      occupied: spot.occupied,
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

async restoreParkingSpot(id: number) {
  const spot = await this.prisma.parkingSpot.findFirst({
    where: {
      id,
      isActive: false,
    },
  });

  if (!spot) {
    throw new NotFoundException('Plaza no encontrada o ya está activa');
  }

  return this.prisma.parkingSpot.update({
    where: { id },
    data: {
      isActive: true,
    },
  });
}
}
