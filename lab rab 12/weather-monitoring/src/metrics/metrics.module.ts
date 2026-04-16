import { Module, NestModule, MiddlewareConsumer } from '@nestjs/common';
import { PrometheusService } from './prometheus.service';
import { PrometheusMiddleware } from './prometheus.middleware';
import { LoggerModule } from '../logging/logger.module';

@Module({
  imports: [LoggerModule],
  providers: [PrometheusService],
  exports: [PrometheusService],
})
export class MetricsModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(PrometheusMiddleware).forRoutes('*');
  }
}