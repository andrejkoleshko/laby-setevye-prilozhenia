import { Module } from '@nestjs/common';
import { GatewayModule } from './gateway/gateway.module';
import { NotificationModule } from './notification/notification.module';

@Module({
  imports: [GatewayModule, NotificationModule],
  controllers: [],
  providers: [],
})
export class AppModule {}