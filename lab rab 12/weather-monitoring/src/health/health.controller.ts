import { Controller, Get, HttpCode, HttpStatus } from '@nestjs/common';
import { HealthCheck, HealthCheckResult } from '@nestjs/terminus';
import { HealthService } from './health.service';

@Controller('health')
export class HealthController {
  constructor(private healthService: HealthService) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  @HealthCheck()
  check(): Promise<HealthCheckResult> {
    return this.healthService.checkHealth();
  }

  @Get('live')
  @HttpCode(HttpStatus.OK)
  @HealthCheck()
  live(): Promise<HealthCheckResult> {
    return this.healthService.checkLiveness();
  }

  @Get('ready')
  @HttpCode(HttpStatus.OK)
  @HealthCheck()
  ready(): Promise<HealthCheckResult> {
    return this.healthService.checkReadiness();
  }
}