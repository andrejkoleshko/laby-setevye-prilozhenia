import { ExceptionFilter, Catch, ArgumentsHost } from '@nestjs/common';
import { Response } from 'express';
import { RpcException } from '@nestjs/microservices';

interface RpcError {
  statusCode?: number;
  message?: string;
}

@Catch(RpcException)
export class RpcExceptionFilter implements ExceptionFilter {
  catch(exception: RpcException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    const error = exception.getError() as RpcError | string;

    if (typeof error === 'string') {
      response.status(404).json({
        statusCode: 404,
        message: error,
        timestamp: new Date().toISOString(),
      });
      return;
    }

    response.status(error?.statusCode || 500).json({
      statusCode: error?.statusCode || 500,
      message: error?.message || 'Internal server error',
      timestamp: new Date().toISOString(),
    });
  }
}
