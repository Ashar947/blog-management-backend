import { Module, OnModuleInit } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigService } from '@nestjs/config';

@Module({
  imports: [
    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => {
        try {
          return {
            uri: configService.get<string>('MONGODB_URL'),
          };
        } catch (error) {
          console.error('Database connection error:', error.message);
          throw error;
        }
      },
    }),
  ],
})
export class DatabaseModule implements OnModuleInit {
  onModuleInit() {
    console.log('DatabaseModule initialized');
  }
}
