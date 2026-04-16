import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bull';
import { OrdersModule } from './orders/orders.module';
import { ApiModule } from './api/api.module';

@Module({
  imports: [
    BullModule.forRoot({
      redis: {
        host: 'localhost',
        port: 6379,
      },
    }),
    OrdersModule,
    ApiModule,
  ],
})
export class AppModule {}