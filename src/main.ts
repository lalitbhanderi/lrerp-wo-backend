import { NestFactory } from '@nestjs/core';
import * as fs from 'fs';
import { AppModule } from './app.module';

// validations
import { ValidationPipe } from '@nestjs/common';
import { useContainer } from 'class-validator';
const { ENV, PORT } = process.env;

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    ...(ENV === 'prod' && {
      httpsOptions: {
        key: fs.readFileSync('./secrets/key.pem'),
        cert: fs.readFileSync('./secrets/crt.pem'),
      },
    }),
  });
  app.enableCors();
  
  // 👇 This tells class-validator to use Nest's DI container
  useContainer(app.select(AppModule), { fallbackOnErrors: true });
  app.useGlobalPipes(new ValidationPipe());
  
  await app.listen(PORT || 3006);
}
bootstrap();
