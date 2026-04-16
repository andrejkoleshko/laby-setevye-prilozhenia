import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { PrometheusService } from './prometheus.service';
import { LoggerService } from '../logging/logger.service';

@Injectable()
export class PrometheusMiddleware implements NestMiddleware {
  constructor(
    private prometheusService: PrometheusService,
    private logger: LoggerService,
  ) {}

  use(req: Request, res: Response, next: NextFunction) {
    const startTime = Date.now();
    const { method, path } = req;

    this.prometheusService.incrementActiveRequests();

    res.on('finish', () => {
      const duration = Date.now() - startTime;
      const statusCode = res.statusCode;

      this.prometheusService.recordHttpRequest(method, path, statusCode, duration);
      this.logger.debug(`${method} ${path} - ${statusCode} (${duration}ms)`, 'Metrics');

      this.prometheusService.decrementActiveRequests();
    });

    next();
  }
}