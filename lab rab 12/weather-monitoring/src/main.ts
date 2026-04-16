import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { AppModule } from './app.module';
import { LoggerService } from './logging/logger.service';
import { PrometheusService } from './metrics/prometheus.service';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';
import { LoggingInterceptor } from './common/interceptors/logging.interceptor';
import { ValidationPipe } from '@nestjs/common';
import * as express from 'express';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);
  const loggerService = app.get(LoggerService);
  const prometheusService = app.get(PrometheusService);

  const port = configService.get<number>('app.port') || 3000;
  const appName = configService.get<string>('app.name') || 'Weather Monitoring';

  // Глобальные фильтры и интерсепторы
  app.useGlobalFilters(new HttpExceptionFilter(loggerService));
  app.useGlobalInterceptors(new LoggingInterceptor(loggerService));
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      forbidNonWhitelisted: true,
    }),
  );

  app.use(express.json());

  // Prometheus metrics endpoint - получаем Express instance и регистрируем маршрут
  const expressApp = app.getHttpAdapter().getInstance();
  expressApp.get('/metrics', async (req, res) => {
    const metrics = await prometheusService.getMetrics();
    res.set('Content-Type', prometheusService.getContentType());
    res.send(metrics);
  });

  await app.listen(port);

  loggerService.log(`${appName} запущено на порту ${port}`, 'Main');
  loggerService.log(`Погода в Беларуси: http://localhost:${port}/weather`, 'Main');
  loggerService.log(`Погода во всех городах: http://localhost:${port}/weather/all`, 'Main');
  loggerService.log(`Метрики: http://localhost:${port}/metrics`, 'Main');
  loggerService.log(`Health checks: http://localhost:${port}/health`, 'Main');
}

bootstrap();