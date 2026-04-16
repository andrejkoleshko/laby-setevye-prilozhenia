import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { LoggerService } from '../logging/logger.service';
import { PrometheusService } from '../metrics/prometheus.service';

@Injectable()
export class ApiService {
  constructor(
    private configService: ConfigService,
    private logger: LoggerService,
    private prometheusService: PrometheusService,
  ) {}

  getAppInfo() {
    this.logger.log('Получение информации о приложении', 'ApiService');
    return {
      name: this.configService.get<string>('app.name'),
      version: this.configService.get<string>('app.version'),
      environment: this.configService.get<string>('app.env'),
      timestamp: new Date(),
    };
  }

  getMetricsInfo() {
    return {
      metricsEnabled: this.configService.get<boolean>('metrics.enabled'),
      metricsPort: this.configService.get<number>('metrics.port'),
      metricsUrl: `http://localhost:${this.configService.get<number>('metrics.port')}/metrics`,
    };
  }

  getHealthEndpoints() {
    return {
      liveness: '/health/live',
      readiness: '/health/ready',
      general: '/health',
    };
  }

  getLogsInfo() {
    return {
      message: 'Логи доступны в папке ./logs',
      files: [
        'error.log - Логи уровня error',
        'combined.log - Все логи',
      ],
    };
  }

  async simulateTask(taskName: string) {
    this.logger.log(`Запуск задачи: ${taskName}`, 'ApiService');
    const delay = Math.random() * 1000;
    await new Promise(resolve => setTimeout(resolve, delay));

    return {
      taskName,
      status: 'completed',
      duration: `${delay.toFixed(2)}ms`,
      message: `Задача "${taskName}" выполнена успешно`,
    };
  }
}