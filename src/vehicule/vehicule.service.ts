import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateVehiculeDto } from './dto/create-vehicule.dto';
import { UpdateVehiculeDto } from './dto/update-vehicule.dto';

@Injectable()
export class VehiculeService {
  constructor(private prisma: PrismaService) {}

  // CREATE
  create(createVehiculeDto: CreateVehiculeDto) {
    return this.prisma.vehicule.create({
      data: {
        matricule: createVehiculeDto.matricule,
        clientId: createVehiculeDto.clientId,
      },
    });
  }

  // FIND ALL ACTIVE
  findAll() {
    return this.prisma.vehicule.findMany({
      include: {
        client: true,
      },
    });
  }

  // FIND ONE ACTIVE
  async findOne(id: number) {
    const vehicule = await this.prisma.vehicule.findFirst({
      where: {
        id
      },
      include: {
        client: true,
      },
    });

    if (!vehicule) {
      throw new NotFoundException('Vehicule not found');
    }

    return vehicule;
  }

  // UPDATE
  async update(id: number, updateVehiculeDto: UpdateVehiculeDto) {
    const vehicule = await this.prisma.vehicule.findFirst({
      where: {
        id
      },
    });

    if (!vehicule) {
      throw new NotFoundException('Vehicule not found');
    }

    return this.prisma.vehicule.update({
      where: { id },
      data: updateVehiculeDto,
    });
  }

  async remove(id: number) {
  const vehicule = await this.prisma.vehicule.findUnique({
    where: { id },
  });

  if (!vehicule) {
    throw new NotFoundException('Vehicule not found');
  }

  const hasReservations = await this.prisma.reservation.count({
  where: { vehiculeId: id },
});

if (hasReservations > 0) {
  throw new BadRequestException(
    'No se puede eliminar un vehículo con reservas',
  );
}

  return this.prisma.vehicule.delete({
    where: { id },
  });
}

}
