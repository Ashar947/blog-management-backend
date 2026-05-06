import { Global, Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './modules/user/user.module';
import { AuthModule } from './modules/auth/auth.module';
import { CommentModule } from './modules/comment/comment.module';
import { DatabaseModule } from './core/database/database.module';
import { JwtModule } from '@nestjs/jwt';
import { PostModule } from './modules/post/post.module';
import { MyLoggerService } from './common/service/logger.service';
import { ConfigModule } from './core/config/config.module';

@Global()
@Module({
  imports: [
    ConfigModule,
    DatabaseModule,
    UserModule,
    AuthModule,
    CommentModule,
    JwtModule.register({
      global: true,
      secret: process.env.ACCESS_SECRET,
    }),
    PostModule,
  ],
  controllers: [AppController],
  providers: [AppService, MyLoggerService],
  exports: [MyLoggerService],
})
export class AppModule {}
