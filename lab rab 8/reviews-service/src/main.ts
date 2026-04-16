import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  await app.listen(3002);
  console.log('Reviews HTTP server listening on port 3002');

  // TCP
  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.TCP,
    options: { host: '127.0.0.1', port: 3002 },
  });

  // RabbitMQ
  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.RMQ,
    options: {
      urls: ['amqp://localhost:5672'],
      queue: 'movies_queue',
      queueOptions: { durable: false },
    },
  });

  await app.startAllMicroservices();
  console.log('Reviews Microservices started (TCP + RMQ)');
}
bootstrap();
