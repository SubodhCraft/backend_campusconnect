import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type UserDocument = User & Document;

@Schema({ timestamps: true })
export class User {
  @Prop({ required: true, trim: true })
  fullName: string;

  @Prop({ required: true, unique: true, trim: true })
  studentId: string;

  @Prop({ required: true })
  department: string;

  @Prop({ required: true })
  yearOfStudy: string;

  @Prop({
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  })
  campusEmail: string;

  @Prop({ required: true, select: false })
  password: string;
}

export const UserSchema = SchemaFactory.createForClass(User);