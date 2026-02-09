import { BadRequestException, ConflictException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateReservationDto } from './dto/create-reservation.dto';
import { UpdateReservationDto } from './dto/update-reservation.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { LogsService } from 'src/logs/logs.service';

@Injectable()
export class ReservationsService {
  constructor(
    private prisma: PrismaService,
    private logs: LogsService,
  ) {}

  async createReservation (clientId: number, createReservationDto: CreateReservationDto,){
    const { vehiculeId, startTime, endTime } = createReservationDto;

    const start = new Date(startTime);
    const end = new Date(endTime);
    const now = new Date();

    if(isNaN(start.getTime()) || isNaN(end.getTime())) 
      throw new BadRequestException('Fechas inválidas.');

    if(start < now || end < now)
      throw new BadRequestException('Las fechas no pueden ser en el pasado.');

    if ( start >= end)
      throw new BadRequestException('Fechas inválidas: la fecha de inicio debe ser anterior a la fecha de fin.');

    const vehicule = await this.prisma.vehicule.findUnique({
      where: { id: vehiculeId}, 
      });
    
    if( !vehicule)  
      throw new NotFoundException('Vehículo no encontrado.');

    if ( vehicule.clientId !== clientId)
      throw new BadRequestException('El vehículo no pertenece al cliente.');

    const overlappingVehicule = await this.prisma.reservation.findFirst({
      where: {
        vehiculeId: createReservationDto.vehiculeId,
        AND: [
          { startTime: { lt: end } },
          { endTime: { gt: start } }
        ],
      },
    });

    if (overlappingVehicule)
      throw new ConflictException('El vehículo ya tiene una reserva para las fechas seleccionadas.');

    const reservation =  await this.prisma.$transaction(async (tx) => {
    const availableSpot = await this.prisma.parkingSpot.findFirst({
      where: {
        reservations: {
          none: {
            AND: [
              { startTime: { lt: new Date(endTime) } },
              { endTime: { gt: new Date(startTime) } }
            ],
          },
        },
      },
    });

    if(!availableSpot) 
      throw new ConflictException('No hay espacios de estacionamiento disponibles para las fechas seleccionadas.');

    return await tx.reservation.create({
      data: {
        startTime: new Date(startTime),
        endTime: new Date(endTime),
        clientId,
        parkingSpotId: availableSpot.id,
        vehiculeId: vehiculeId
      },
      include:{
        parkingSpot: true,
        vehicule: true,
      },
    });
  });

  await this.logs.create({
    type: 'RESERVATION_CREATED',
    userId: clientId,
    reservationId: reservation.id,
    vehiculeId: vehiculeId,
    parkingSpotId: reservation.parkingSpotId,
    details: {
      startTime: reservation.startTime,
      endTime: reservation.endTime,
    },
  });

  return reservation;
}

  async cancelReservation(reservationId: number, userId: number) {
  const reservation = await this.prisma.reservation.findUnique({
    where: { id: reservationId },
  });

  if(!reservation)
    throw new NotFoundException('Reserva no encontrada.');

  if (reservation.clientId !== userId) {
  throw new ForbiddenException('No tienes permiso para cancelar esta reserva.');
}

  await this.prisma.reservation.delete({
    where: { id: reservationId },
  });

  await this.logs.create({
    type: 'CANCELLED_RESERVATION',
    userId,
    reservationId,
    parkingSpotId: reservation.parkingSpotId,
    vehiculeId: reservation.vehiculeId,
  });
  }

  async vehiculeEntry(reservationId: number, userId: number) {
    const reservation = await this.prisma.reservation.findUnique({
      where: { id: reservationId },
    });

      if (!reservation) {
    throw new NotFoundException('Reserva no encontrada.');
  }

    const now = new Date();

  if (now < reservation.startTime || now > reservation.endTime) {
    throw new BadRequestException(
      'Entrada de vehículo fuera del horario de reserva permitido.'
    );
  }

    await this.prisma.parkingSpot.update({
      where: { id: reservation.parkingSpotId },
      data: { occupied: true },
    });

    await this.logs.create({
      type: 'VEHICLE_ENTRY',
      userId,
      reservationId,
      parkingSpotId: reservation.parkingSpotId,
      vehiculeId: reservation.vehiculeId,
          details: {
      entryTime: now,
      reservationStart: reservation.startTime,
      reservationEnd: reservation.endTime,
    },
    })
  }

  async vehiculeExit(reservationId: number, userId: number) {
    const reservation = await this.prisma.reservation.findUnique({
      where: { id: reservationId },
    });

      if (!reservation) {
    throw new NotFoundException('Reserva no encontrada.');
  }

    
  await this.prisma.reservation.delete({
    where: { id: reservationId },
  });

    await this.prisma.parkingSpot.update({
      where: { id: reservation.parkingSpotId },
      data: { occupied: false },
    });

    const now = new Date();

    await this.logs.create({
      type: 'VEHICLE_EXIT',
      userId,
      reservationId,
      parkingSpotId: reservation.parkingSpotId,
      vehiculeId: reservation.vehiculeId,
                details: {
      exitTime: now,
      reservationStart: reservation.startTime,
      reservationEnd: reservation.endTime,
    },
    });
  }

  async findAll() {
  return this.prisma.reservation.findMany({
    include: {
      parkingSpot: true,
      vehicule: true,
      client: true,
    },
    orderBy: {
      startTime: 'asc',
    },
  });
}

async findOne(id: number) {
  const reservation = await this.prisma.reservation.findUnique({
    where: { id },
    include: {
      parkingSpot: true,
      vehicule: true,
      client: true,
    },
  });

  if (!reservation) {
    throw new NotFoundException('Reserva no encontrada.');
  }

  return reservation;
}

async update(
  reservationId: number,
  userId: number,
  updateReservationDto: UpdateReservationDto,
) {
  const reservation = await this.prisma.reservation.findUnique({
    where: { id: reservationId },
  });

  if (!reservation) {
    throw new NotFoundException('Reserva no encontrada.');
  }

  if (reservation.clientId !== userId) {
    throw new ForbiddenException('No tienes permiso para modificar esta reserva.');
  }

  const startTime = updateReservationDto.startTime
    ? new Date(updateReservationDto.startTime)
    : reservation.startTime;

  const endTime = updateReservationDto.endTime
    ? new Date(updateReservationDto.endTime)
    : reservation.endTime;

  if (startTime >= endTime) {
    throw new BadRequestException(
      'Fechas inválidas: la fecha de inicio debe ser anterior a la fecha de fin.'
    );
  }

  const overlappingReservation = await this.prisma.reservation.findFirst({
    where: {
      vehiculeId: reservation.vehiculeId,
      id: { not: reservationId },
      AND: [
        { startTime: { lt: endTime } },
        { endTime: { gt: startTime } },
      ],
    },
  });

  if (overlappingReservation) {
    throw new ConflictException(
      'El vehículo ya tiene otra reserva en ese horario.'
    );
  }

  const updatedReservation = await this.prisma.reservation.update({
    where: { id: reservationId },
    data: {
      startTime,
      endTime,
    },
    include: {
      parkingSpot: true,
      vehicule: true,
    },
  });

  await this.logs.create({
    type: 'RESERVATION_UPDATED',
    userId,
    reservationId,
    vehiculeId: reservation.vehiculeId,
    parkingSpotId: reservation.parkingSpotId,
    details: {
      oldStart: reservation.startTime,
      oldEnd: reservation.endTime,
      newStart: startTime,
      newEnd: endTime,
    },
  });

  return updatedReservation;
}


}
