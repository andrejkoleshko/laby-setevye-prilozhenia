import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { Request } from 'express';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest<Request>();
    const { method, url } = request;
    const startTime = Date.now();
    console.log(`[${new Date().toISOString()}] ${method} ${url} - Started`);

    return next.handle().pipe(
      tap({
        next: () => {
          const duration = Date.now() - startTime;
          console.log(`[${new Date().toISOString()}] ${method} ${url} - Completed in ${duration}ms`);
        },
        error: (error) => {
          const duration = Date.now() - startTime;
          console.error(`[${new Date().toISOString()}] ${method} ${url} - Error in ${duration}ms:`, error.message);
        },
      }),
    );
  }
}
