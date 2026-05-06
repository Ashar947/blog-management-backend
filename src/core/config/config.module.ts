import { Module } from '@nestjs/common';
import { ConfigModule as NestJsConfigModule } from '@nestjs/config';
import Joi from 'joi';

@Module({
    imports: [
        NestJsConfigModule.forRoot({
            isGlobal: true,
            validationSchema: Joi.object({
                NODE_ENV: Joi.string().required(),
                PORT: Joi.number().required(),
                CORS_ORIGIN: Joi.string().required(),
                MONGODB_URL: Joi.string().required(),
                ACCESS_SECRET: Joi.string().required(),
            }),
        }),
    ],
    exports: [NestJsConfigModule],
})
export class ConfigModule { }