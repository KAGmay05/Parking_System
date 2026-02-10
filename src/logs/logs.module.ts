import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { LogsController } from './logs.controller';
import { LogsService } from './logs.service';
import { ParkingLog, ParkingLogSchema } from './logs.schema';

@Module({
    imports: [
        MongooseModule.forFeature([
            { name: ParkingLog.name, schema: ParkingLogSchema },
        ]),
    ],
    controllers: [LogsController],
    providers: [LogsService],
    exports: [LogsService],
})

export class LogsModule {}