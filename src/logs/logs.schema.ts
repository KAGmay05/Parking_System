import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema()
export class ParkingLog extends Document {

    @Prop({ required: true })
    type: string;

    @Prop({default: Date.now})
    timestamp: Date;

    @Prop()
    userId: number;

    @Prop()
    reservationId: number;

    @Prop()
    vehiculeId: number;

    @Prop()
    parkingSpotId: number;

    @Prop({ type: Object })
    details: Record<string, any>;

}

export const ParkingLogSchema = SchemaFactory.createForClass(ParkingLog);