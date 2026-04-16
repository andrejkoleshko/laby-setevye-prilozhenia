import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { ReviewsMicroController } from './reviews/reviews.controller';
import { ReviewsService } from './reviews/reviews.service';
import { HealthController } from './health/health.controller';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'MOVIES_SERVICE',
        transport: Transport.TCP,
        options: {
          host: '127.0.0.1',
          port: 3001,
        },
      },
      {
        name: 'RABBITMQ_SERVICE',
        transport: Transport.RMQ,
        options: {
          urls: ['amqp://localhost:5672'],
          queue: 'movies_queue',
          queueOptions: { durable: false },
        },
      },
    ]),
  ],
  controllers: [ReviewsMicroController, HealthController],
  providers: [ReviewsService],
})
export class AppModule {}
