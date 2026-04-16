import { Injectable } from '@nestjs/common';

@Injectable()
export class CircuitBreakerService {
  private failureCount = 0;
  private readonly failureThreshold = 3;
  private readonly resetTimeout = 5000; // 5 секунд
  private state: 'CLOSED' | 'OPEN' | 'HALF_OPEN' = 'CLOSED';
  private nextAttempt = Date.now();

  isOpen() {
    if (this.state === 'OPEN' && Date.now() > this.nextAttempt) {
      this.state = 'HALF_OPEN';
      console.log('[CircuitBreaker] HALF_OPEN — пробуем восстановить');
    }
    return this.state === 'OPEN';
  }

  success() {
    this.failureCount = 0;
    if (this.state !== 'CLOSED') {
      console.log('[CircuitBreaker] CLOSED — сервис восстановился');
    }
    this.state = 'CLOSED';
  }

  failure() {
    this.failureCount++;

    if (this.failureCount >= this.failureThreshold) {
      this.state = 'OPEN';
      this.nextAttempt = Date.now() + this.resetTimeout;
      console.log('[CircuitBreaker] OPEN — Movies‑service недоступен');
    }
  }
}
