import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ParkingLog } from './logs.schema';

@Injectable()
export class LogsService{
    constructor(
        @InjectModel(ParkingLog.name)
        private logModel: Model<ParkingLog>,
    ) {}

    create(data: Partial<ParkingLog>) {
        return this.logModel.create(data);
    }

    findAll() {
        return this.logModel.find().sort({ timestamp: -1 });
    }

}