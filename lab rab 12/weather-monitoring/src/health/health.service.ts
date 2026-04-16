import { Injectable } from '@nestjs/common';
import {
  HealthCheckService,
  MemoryHealthIndicator,
  DiskHealthIndicator,
  HealthCheckResult,
} from '@nestjs/terminus';
import { LoggerService } from '../logging/logger.service';
import * as os from 'os';

@Injectable()
export class HealthService {
  private diskPath: string;

  constructor(
    private health: HealthCheckService,
    private memory: MemoryHealthIndicator,
    private disk: DiskHealthIndicator,
    private logger: LoggerService,
  ) {
    // Определяем путь для проверки диска в зависимости от ОС
    if (os.platform() === 'win32') {
      this.diskPath = 'C:\\';
    } else {
      this.diskPath = '/';
    }
  }

  async checkHealth(): Promise<HealthCheckResult> {
    this.logger.log('Выполняется полная проверка здоровья', 'HealthService');
    return this.health.check([
      () => this.memory.checkHeap('memory_heap', 150 * 1024 * 1024),
      () => this.memory.checkRSS('memory_rss', 300 * 1024 * 1024),
      () => this.disk.checkStorage('disk', { thresholdPercent: 0.75, path: this.diskPath }),
    ]);
  }

  async checkLiveness(): Promise<HealthCheckResult> {
    this.logger.log('Выполняется проверка liveness', 'HealthService');
    return this.health.check([
      async () => ({ application: { status: 'up' } }),
    ]);
  }

  async checkReadiness(): Promise<HealthCheckResult> {
    this.logger.log('Выполняется проверка readiness', 'HealthService');
    return this.health.check([
      () => this.memory.checkHeap('memory_heap', 150 * 1024 * 1024),
    ]);
  }
}