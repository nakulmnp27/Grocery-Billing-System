// import { NestFactory } from '@nestjs/core';
// import { ConfigService } from '@nestjs/config';
// import { AppModule } from './app.module';

// async function bootstrap() {
//   const app = await NestFactory.create(AppModule);

//   const configService = app.get(ConfigService);
//   const port = configService.get<number>('PORT') ?? 3000;

//   await app.listen(port);

//   console.log(`🚀 Server is running on http://localhost:${port}`);
// }

// bootstrap();
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

import { AppModule } from './app.module';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

app.enableCors({
  origin: [
    'http://localhost:5173',
    'http://10.38.95.147:5173',
    'https://grocery-billing-system-spgg-olive.vercel.app',
    'https://grocery-billing-system-spgg-2qqb8r7-ni-nakulmnps-projects.vercel.app',
  ],
  credentials: true,
});

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    }),
  );

  const config = new DocumentBuilder()
  .setTitle('Grocery Billing API')
  .setDescription('API documentation for Grocery Billing System')
  .setVersion('1.0')
  .build();

const document = SwaggerModule.createDocument(app, config);

SwaggerModule.setup('api', app, document);

  const configService = app.get(ConfigService);
  const port = configService.get<number>('PORT') ?? 3000;

  await app.listen(port);
  console.log(`🚀 Server is running on http://localhost:${port}`);
}

bootstrap();