import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Req, ParseIntPipe } from '@nestjs/common';
import { ReservationsService } from './reservations.service';
import { CreateReservationDto } from './dto/create-reservation.dto';
import { UpdateReservationDto } from './dto/update-reservation.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { RolesGuard } from 'src/auth/roles.guards';
import { Roles } from 'src/auth/roles.decorator';
import { Role } from '@prisma/client';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('reservations')
export class ReservationsController {
  constructor(private readonly reservationsService: ReservationsService) {}

  @Post()
  @Roles(Role.CLIENT)
  create(
    @Req() req,
    @Body() createReservationDto: CreateReservationDto,) {
    const clientId = req.user.id; 
    return this.reservationsService.createReservation(clientId, createReservationDto);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.EMPLOYEE)
  @Post(':id/entry')
  vehicleEntry(
   @Param('id', ParseIntPipe) id: number,
   @Req() req,
  ) {
    return this.reservationsService.vehiculeEntry(id, req.user.id);
    }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.EMPLOYEE)
  @Post(':id/exit')
  vehicleExit(
    @Param('id', ParseIntPipe) id: number,
    @Req() req,
    ) {
      return this.reservationsService.vehiculeExit(id, req.user.id);
      }


  @Get()
  @Roles(Role.EMPLOYEE, Role.ADMIN)
  findAll() {
    return this.reservationsService.findAll();
  } 

  @Get(':id')
  @Roles(Role.EMPLOYEE, Role.ADMIN)
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.reservationsService.findOne(id);
  }

  @Patch(':id')
  @Roles(Role.CLIENT)
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateReservationDto: UpdateReservationDto,
    @Req() req,
  ) {
    const userId = req.user.id;
    return this.reservationsService.update(
      id,
      userId,
      updateReservationDto,
    );
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.CLIENT)
  @Delete(':id/cancel')
  cancel(@Param('id', ParseIntPipe) id: number, @Req() req) {
    const userId = req.user.id;
    return this.reservationsService.cancelReservation(id, userId);
  }
}
