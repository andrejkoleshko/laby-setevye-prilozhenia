import { NestFactory } from '@nestjs/core';
import { Transport, MicroserviceOptions } from '@nestjs/microservices';
import { Logger } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AppModule,
    {
      transport: Transport.RMQ,
      options: {
        urls: ['amqp://guest:guest@localhost:5672'],
        queue: 'notifications_queue',
        queueOptions: {
          durable: false
        },
        prefetch: 1,
        noAck: false  // ← добавьте эту строку
      }
    }
  );
  
  await app.listen();
  Logger.log('Notification Microservice is listening for messages');
}

bootstrap();