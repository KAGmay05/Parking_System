import { Controller, Get, UseGuards } from "@nestjs/common";
import { LogsService } from "./logs.service";
import { RolesGuard } from 'src/auth/roles.guards';
import { Roles } from 'src/auth/roles.decorator';
import { Role } from '@prisma/client';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';

@Controller('logs')
@UseGuards(JwtAuthGuard, RolesGuard)
export class LogsController {
    constructor(private logsService: LogsService) {}

    @Get()
    @Roles(Role.ADMIN)
    findAll() {
        return this.logsService.findAll();
    }
}