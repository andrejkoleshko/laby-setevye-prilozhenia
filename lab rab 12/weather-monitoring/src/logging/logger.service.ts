import { Injectable, LoggerService as ILogger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as winston from 'winston';
import * as path from 'path';
import * as fs from 'fs';

@Injectable()
export class LoggerService implements ILogger {
  private logger: winston.Logger;

  constructor(private configService: ConfigService) {
    const logDir = this.configService.get<string>('logging.directory') || './logs';
    const isDevelopment = this.configService.get<string>('app.env') === 'development';
    const logLevel = this.configService.get<string>('logging.level') || 'info';
    const logJson = this.configService.get<boolean>('logging.json') || false;

    // Проверяем, что logDir определен и создаем директорию
    if (logDir && !fs.existsSync(logDir)) {
      fs.mkdirSync(logDir, { recursive: true });
    }

    const transports: winston.transport[] = [
      new winston.transports.Console({
        format: isDevelopment
          ? winston.format.combine(
              winston.format.colorize(),
              winston.format.printf(({ level, message, timestamp, context }) => {
                return `${timestamp} [${context}] ${level}: ${message}`;
              })
            )
          : winston.format.json(),
      }),
    ];

    // Добавляем файловые транспорты только если logDir определен
    if (logDir) {
      transports.push(
        new winston.transports.File({
          filename: path.join(logDir, 'error.log'),
          level: 'error',
          format: winston.format.combine(winston.format.timestamp(), winston.format.json()),
        }),
        new winston.transports.File({
          filename: path.join(logDir, 'combined.log'),
          format: winston.format.combine(winston.format.timestamp(), winston.format.json()),
        })
      );
    }

    this.logger = winston.createLogger({
      level: logLevel,
      format: winston.format.combine(
        winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
        winston.format.errors({ stack: true })
      ),
      defaultMeta: { service: 'weather-monitoring' },
      transports,
    });
  }

  log(message: string, context?: string) {
    this.logger.info(message, { context });
  }

  error(message: string, trace?: string, context?: string) {
    this.logger.error(message, { trace, context });
  }

  warn(message: string, context?: string) {
    this.logger.warn(message, { context });
  }

  debug(message: string, context?: string) {
    this.logger.debug(message, { context });
  }

  info(message: string, context?: string) {
    this.logger.info(message, { context });
  }
}