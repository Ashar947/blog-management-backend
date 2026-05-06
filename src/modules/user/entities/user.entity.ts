import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, SchemaTypes, Types } from 'mongoose';

export enum RolesTypeEnum {
    ADMIN = 'ADMIN',
    AUTHOR = 'AUTHOR',
}


@Schema({ timestamps: true, versionKey: false })
export class User extends Document<Types.ObjectId> {
    @Prop({ type: SchemaTypes.String, required: true })
    name: string;

    @Prop({ type: SchemaTypes.String, required: true, unique: true })
    email: string;

    @Prop({ type: SchemaTypes.String, required: false })
    password: string;

    @Prop({
        type: SchemaTypes.String,
        enum: RolesTypeEnum,
        default: RolesTypeEnum.AUTHOR,
        required: true,
    })
    role: RolesTypeEnum;

}

export const UserSchema = SchemaFactory.createForClass(User);