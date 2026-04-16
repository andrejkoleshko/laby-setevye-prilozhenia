import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { WeatherService } from './weather.service';
import { WeatherController } from './weather.controller';
import { LoggerModule } from '../logging/logger.module';
import { MetricsModule } from '../metrics/metrics.module';

@Module({
  imports: [HttpModule, LoggerModule, MetricsModule],
  providers: [WeatherService],
  controllers: [WeatherController],
  exports: [WeatherService],
})
export class WeatherModule {}