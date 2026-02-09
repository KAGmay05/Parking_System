import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, ParseIntPipe } from '@nestjs/common';
import { ParkingService } from './parking.service';
import { ParkingSpotOccupancyDto, CreateParkingDto  } from './dto/create-parking.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { RolesGuard } from 'src/auth/roles.guards';
import { Roles } from 'src/auth/roles.decorator';
import { Role } from '@prisma/client';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('parking')
export class ParkingController {
  constructor(private readonly parkingService: ParkingService) {}

  @Post()
  @Roles(Role.EMPLOYEE, Role.ADMIN)
  create(@Body() createParkingDto: CreateParkingDto) {
    return this.parkingService.create(createParkingDto);
  }

  @Get()
  findAll() {
    return this.parkingService.findAll();
  }

  @Get('occupancy')
  @Roles(Role.EMPLOYEE, Role.ADMIN)
  async getOccupancy(): Promise<ParkingSpotOccupancyDto[]> {
    return this.parkingService.getOccupancy();
  }

  @Get(':id')
  @Roles(Role.EMPLOYEE, Role.ADMIN)
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.parkingService.findOne(id);
  }

  @Patch(':id')
  @Roles(Role.EMPLOYEE, Role.ADMIN)
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateParkingDto: CreateParkingDto,
  ) {
    return this.parkingService.update(id, updateParkingDto);
  }

  // SOFT DELETE PARKING SPOT
  @Delete(':id')
  @Roles(Role.EMPLOYEE, Role.ADMIN)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.parkingService.removeParkingSpot(id);
  }

  @Patch(':id/restore')
  @Roles(Role.EMPLOYEE, Role.ADMIN)
  restoreParkingSpot(@Param('id', ParseIntPipe) id: number) {
    return this.parkingService.restoreParkingSpot(id);
  }
}
