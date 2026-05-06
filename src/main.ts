import hpp from 'hpp';
import helmet from 'helmet';
import compression from 'compression';
import { AppModule } from './app.module';
import * as bodyParser from 'body-parser';
import { ConfigService } from '@nestjs/config';
import { ValidationPipe } from '@nestjs/common';
import { NestFactory, Reflector } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { JwtService } from '@nestjs/jwt';
import { AuthGuard } from './common/guards/auth.guard';
import { UserService } from './modules/user/user.service';
import { MyLoggerService } from './common/service/logger.service';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);
  const jwtService = app.get(JwtService);
  const reflector = app.get(Reflector);

  const logger = app.get(MyLoggerService);
  app.useLogger(logger);

  app.enableCors({
    origin: configService.get<string>('CORS_ORIGIN'),
  });

  // Middleware
  app.use(hpp()); // Prevent HTTP Parameter Pollution
  app.use(helmet()); // Security middleware
  app.use(compression()); // Enable compression for responses
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: false,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );
  const userService = app.get(UserService);
  app.useGlobalGuards(
    new AuthGuard(jwtService, userService, reflector, configService),
  );

  const config = new DocumentBuilder()
    .setTitle('Blog Management Backend')
    .setDescription('Api Documentation for the project')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);

  SwaggerModule.setup('/api/v1/docs', app, document, {
    swaggerOptions: {
      persistAuthorization: true,
    },
  });

  const PORT = configService.get<string>('PORT') as string;

  await app.listen(PORT, () => {
    logger.log(
      `Blog Management Backend Server listening on the port ${PORT} | ${configService.get<string>('NODE_ENV')}`,
      'Bootstrap',
    );
  });
}
bootstrap();
