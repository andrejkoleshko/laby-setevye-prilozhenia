import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { ApiService } from './api.service';
import { PrometheusService } from '../metrics/prometheus.service';

@Controller('api')
export class ApiController {
  constructor(
    private apiService: ApiService,
    private prometheusService: PrometheusService,
  ) {}

  @Get('info')
  getAppInfo() {
    return this.apiService.getAppInfo();
  }

  @Get('metrics/info')
  getMetricsInfo() {
    return this.apiService.getMetricsInfo();
  }

  @Get('health-endpoints')
  getHealthEndpoints() {
    return this.apiService.getHealthEndpoints();
  }

  @Get('logs')
  getLogs(@Query('level') level?: string) {
    return this.apiService.getLogsInfo();
  }

  @Post('task')
  async simulateTask(@Body() body: { taskName: string }) {
    return this.apiService.simulateTask(body.taskName);
  }

  @Get('metrics')
  getMetrics() {
    return {
      contentType: this.prometheusService.getContentType(),
      message: 'Используйте /metrics для сбора метрик Prometheus',
    };
  }
}