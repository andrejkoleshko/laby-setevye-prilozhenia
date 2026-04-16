import { Injectable } from '@nestjs/common';
import { Registry, Counter, Histogram, Gauge } from 'prom-client';

@Injectable()
export class PrometheusService {
  private registry: Registry;
  private httpRequestsTotal: Counter;
  private httpRequestDuration: Histogram;
  private weatherApiCalls: Counter;
  private cacheHits: Counter;
  private cacheMisses: Counter;
  private activeRequests: Gauge;

  constructor() {
    this.registry = new Registry();

    this.httpRequestsTotal = new Counter({
      name: 'http_requests_total',
      help: 'Total number of HTTP requests',
      labelNames: ['method', 'route', 'status_code'],
      registers: [this.registry],
    });

    this.httpRequestDuration = new Histogram({
      name: 'http_request_duration_ms',
      help: 'Duration of HTTP requests in milliseconds',
      labelNames: ['method', 'route', 'status_code'],
      buckets: [0.5, 5, 15, 50, 100, 500, 1000, 2500, 5000],
      registers: [this.registry],
    });

    this.weatherApiCalls = new Counter({
      name: 'weather_api_calls_total',
      help: 'Total number of calls to weather API',
      labelNames: ['city'],
      registers: [this.registry],
    });

    this.cacheHits = new Counter({
      name: 'weather_cache_hits_total',
      help: 'Total number of cache hits',
      registers: [this.registry],
    });

    this.cacheMisses = new Counter({
      name: 'weather_cache_misses_total',
      help: 'Total number of cache misses',
      registers: [this.registry],
    });

    this.activeRequests = new Gauge({
      name: 'active_requests',
      help: 'Number of active requests',
      registers: [this.registry],
    });
  }

  recordHttpRequest(method: string, route: string, statusCode: number, duration: number) {
    this.httpRequestsTotal.labels(method, route, statusCode.toString()).inc();
    this.httpRequestDuration.labels(method, route, statusCode.toString()).observe(duration);
  }

  recordWeatherApiCall(city: string) {
    this.weatherApiCalls.labels(city).inc();
  }

  recordCacheHit() {
    this.cacheHits.inc();
  }

  recordCacheMiss() {
    this.cacheMisses.inc();
  }

  incrementActiveRequests() {
    this.activeRequests.inc();
  }

  decrementActiveRequests() {
    this.activeRequests.dec();
  }

  getMetrics(): Promise<string> {
    return this.registry.metrics();
  }

  getContentType(): string {
    return this.registry.contentType;
  }
}