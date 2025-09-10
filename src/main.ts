import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { AppExceptionHandler } from './exception/AppExceptionHandler';
import { StandardResponseInterceptor } from './common/interceptors/standard-response.interceptor';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe({ transform: true, whitelist: true }));
  app.useGlobalFilters(new AppExceptionHandler());
  app.useGlobalInterceptors(new StandardResponseInterceptor());
  await app.listen(process.env.PORT || 3000);
  // eslint-disable-next-line no-console
  console.log(`🚀 idm-service is running on http://localhost:${process.env.PORT || 3000}`);
}
bootstrap();
