import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  ServiceUnavailableException,
} from '@nestjs/common';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { CircuitBreakerService } from './circuit-breaker.service';

@Injectable()
export class CircuitBreakerInterceptor implements NestInterceptor {
  constructor(private readonly cb: CircuitBreakerService) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    if (this.cb.isOpen()) {
      console.log('[CircuitBreaker] BLOCKED — цепь открыта');
      return throwError(() => new ServiceUnavailableException(
        'Movies‑service temporarily unavailable (circuit open)',
      ));
    }

    return next.handle().pipe(
      tap(() => this.cb.success()),
      catchError(err => {
        this.cb.failure();

        const message = String(err?.message || '');

        const isServiceDown =
          err?.code === 'ECONNREFUSED' ||
          err?.code === 'ECONNRESET' ||
          err?.code === 'ETIMEOUT' ||
          message.includes('No response') ||
          message.includes('timeout') ||
          message.includes('closed') ||
          message.includes('socket') ||
          message.includes('ECONN');

        if (isServiceDown) {
          console.log('[CircuitBreaker] Сервис недоступен:', err.code || err.message);
          return throwError(() => new ServiceUnavailableException(
            'Movies‑service unavailable',
          ));
        }

        return throwError(() => err);
      }),
    );
  }
}
