import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { PrismaModule } from './prisma/prisma.module';
import { ReservationsModule } from './reservations/reservations.module';
import { ParkingModule } from './parking/parking.module';
import { UserModule } from './user/user.module';
import { MongooseModule } from '@nestjs/mongoose';
import { LogsModule } from './logs/logs.module';
import { VehiculeModule } from './vehicule/vehicule.module';

@Module({
  imports: [
    AuthModule,
    PrismaModule,
    ReservationsModule,
    ParkingModule,
    UserModule,
    MongooseModule.forRoot(process.env.MONGO_URL!),
    LogsModule,
    VehiculeModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
