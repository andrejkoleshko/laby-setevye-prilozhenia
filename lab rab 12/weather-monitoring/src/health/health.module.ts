import { Module } from '@nestjs/common';
import { TerminusModule } from '@nestjs/terminus';
import { HttpModule } from '@nestjs/axios';
import { HealthService } from './health.service';
import { HealthController } from './health.controller';
import { LoggerModule } from '../logging/logger.module';

@Module({
  imports: [TerminusModule, HttpModule, LoggerModule],
  providers: [HealthService],
  controllers: [HealthController],
})
export class HealthModule {}