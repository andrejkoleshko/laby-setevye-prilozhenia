import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Запускаем HTTP‑сервер для health‑чека
  await app.listen(3001);
  console.log('Movies HTTP server listening on port 3001');

  // Подключаем TCP‑микросервис
  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.TCP,
    options: { host: '127.0.0.1', port: 3001 },
  });

  await app.startAllMicroservices();
  console.log('Movies Microservice (TCP) listening on port 3001');
}
bootstrap();
