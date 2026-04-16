import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { LoggerService } from '../logging/logger.service';
import { PrometheusService } from '../metrics/prometheus.service';
import { WeatherResponseDto } from './dto/weather-response.dto';

interface CacheEntry {
  data: WeatherResponseDto;
  expiresAt: Date;
}

@Injectable()
export class WeatherService {
  private cache: Map<string, CacheEntry> = new Map();

  private cities: Map<string, { lat: number; lon: number }> = new Map([
    ['Минск', { lat: 53.9025, lon: 27.5615 }],
    ['Гродно', { lat: 53.6667, lon: 23.8333 }],
    ['Брест', { lat: 52.0975, lon: 23.6878 }],
    ['Витебск', { lat: 55.1833, lon: 30.1667 }],
    ['Могилев', { lat: 53.9167, lon: 30.3333 }],
    ['Гомель', { lat: 52.4333, lon: 31.0000 }],
  ]);

  constructor(
    private configService: ConfigService,
    private httpService: HttpService,
    private logger: LoggerService,
    private prometheusService: PrometheusService,
  ) {}

  async getWeather(city?: string, lat?: number, lon?: number): Promise<WeatherResponseDto> {
    const startTime = Date.now();
    let cacheKey: string;
    let targetCity: string;

    if (city) {
      const coords = this.cities.get(city);
      if (!coords) {
        this.logger.warn(`Неизвестный город: ${city}`, 'WeatherService');
        throw new Error(`Город "${city}" не найден. Доступные города: ${Array.from(this.cities.keys()).join(', ')}`);
      }
      cacheKey = city;
      targetCity = city;
      lat = coords.lat;
      lon = coords.lon;
    } else if (lat && lon) {
      cacheKey = `${lat},${lon}`;
      targetCity = this.findCityByCoords(lat, lon) || `${lat},${lon}`;
    } else {
      targetCity = this.configService.get<string>('weather.defaultCity') || 'Минск';
      const defaultCoords = this.cities.get(targetCity);
      if (!defaultCoords) {
        targetCity = 'Минск';
        cacheKey = targetCity;
        lat = 53.9025;
        lon = 27.5615;
      } else {
        cacheKey = targetCity;
        lat = defaultCoords.lat;
        lon = defaultCoords.lon;
      }
    }

    const cached = this.cache.get(cacheKey);
    const now = new Date();
    if (cached && cached.expiresAt > now) {
      this.logger.debug(`Cache hit для ${cacheKey}`, 'WeatherService');
      this.prometheusService.recordCacheHit();
      this.logger.info(`Погода для ${targetCity} получена из кэша`, 'WeatherService');
      return { ...cached.data, fromCache: true };
    }

    this.logger.debug(`Cache miss для ${cacheKey}`, 'WeatherService');
    this.prometheusService.recordCacheMiss();
    this.prometheusService.recordWeatherApiCall(targetCity);

    const apiUrl = this.configService.get<string>('weather.apiUrl') || 'https://api.open-meteo.com/v1/forecast';
    const url = `${apiUrl}?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=temperature_2m,relativehumidity_2m,windspeed_10m&timezone=Europe/Minsk`;

    this.logger.log(`Запрос погоды для ${targetCity} (${lat}, ${lon})`, 'WeatherService');

    try {
      const response = await firstValueFrom(this.httpService.get(url));
      const data = response.data;

      const weatherDescription = this.getWeatherDescription(data.current_weather?.weathercode || 0);

      const weatherData: WeatherResponseDto = {
        city: targetCity,
        temperature: data.current_weather?.temperature || 0,
        feelsLike: data.current_weather?.temperature || 0,
        humidity: data.hourly?.relativehumidity_2m?.[0] || 0,
        windSpeed: data.current_weather?.windspeed || 0,
        conditions: weatherDescription,
        timestamp: new Date(),
        fromCache: false,
      };

      const ttl = this.configService.get<number>('weather.cacheTtl') || 300;
      this.cache.set(cacheKey, {
        data: weatherData,
        expiresAt: new Date(Date.now() + ttl * 1000),
      });

      const duration = Date.now() - startTime;
      this.logger.info(
        `Погода для ${targetCity} получена за ${duration}мс: ${weatherData.temperature}°C, ${weatherDescription}`,
        'WeatherService',
      );

      return weatherData;
    } catch (error) {
      this.logger.error(`Ошибка получения погоды: ${error.message}`, error.stack, 'WeatherService');
      throw new Error('Не удалось получить данные о погоде');
    }
  }

  async getAllCitiesWeather(): Promise<WeatherResponseDto[]> {
    const results: WeatherResponseDto[] = [];
    for (const city of this.cities.keys()) {
      try {
        const weather = await this.getWeather(city);
        results.push(weather);
      } catch (error) {
        this.logger.error(`Ошибка получения погоды для ${city}: ${error.message}`, '', 'WeatherService');
      }
    }
    return results;
  }

  async getStats(): Promise<any> {
    return {
      cities: Array.from(this.cities.keys()),
      citiesCount: this.cities.size,
      cacheSize: this.cache.size,
      cacheEntries: Array.from(this.cache.entries()).map(([key, entry]) => ({
        key,
        expiresAt: entry.expiresAt,
        expiresIn: Math.max(0, Math.floor((entry.expiresAt.getTime() - Date.now()) / 1000)),
      })),
    };
  }

  private findCityByCoords(lat: number, lon: number): string | null {
    for (const [city, coords] of this.cities.entries()) {
      if (Math.abs(coords.lat - lat) < 0.01 && Math.abs(coords.lon - lon) < 0.01) {
        return city;
      }
    }
    return null;
  }

  private getWeatherDescription(code: number): string {
    const conditions: Record<number, string> = {
      0: 'Ясно',
      1: 'Преимущественно ясно',
      2: 'Переменная облачность',
      3: 'Пасмурно',
      45: 'Туман',
      48: 'Туман с изморозью',
      51: 'Легкая морось',
      53: 'Морось',
      55: 'Сильная морось',
      56: 'Ледяная морось',
      57: 'Сильная ледяная морось',
      61: 'Небольшой дождь',
      63: 'Дождь',
      65: 'Сильный дождь',
      66: 'Ледяной дождь',
      67: 'Сильный ледяной дождь',
      71: 'Небольшой снег',
      73: 'Снег',
      75: 'Сильный снег',
      77: 'Снежные зерна',
      80: 'Небольшой ливень',
      81: 'Ливень',
      82: 'Сильный ливень',
      85: 'Небольшой снегопад',
      86: 'Снегопад',
      95: 'Гроза',
      96: 'Гроза с градом',
      99: 'Сильная гроза с градом',
    };
    return conditions[code] || 'Неизвестно';
  }
}