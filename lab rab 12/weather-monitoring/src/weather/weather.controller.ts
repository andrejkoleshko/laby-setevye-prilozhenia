import { Controller, Get, Query, Param } from '@nestjs/common';
import { WeatherService } from './weather.service';
import { LoggerService } from '../logging/logger.service';
import { WeatherRequestDto } from './dto/weather-request.dto';

@Controller('weather')
export class WeatherController {
  constructor(
    private weatherService: WeatherService,
    private logger: LoggerService,
  ) {}

  @Get()
  async getWeather(@Query() query: WeatherRequestDto) {
    this.logger.log(`GET /weather - город: ${query.city || 'по координатам'}`, 'WeatherController');
    return this.weatherService.getWeather(query.city, query.lat, query.lon);
  }

  @Get('all')
  async getAllCitiesWeather() {
    this.logger.log('GET /weather/all - все города Беларуси', 'WeatherController');
    return this.weatherService.getAllCitiesWeather();
  }

  @Get('cities')
  async getCities() {
    this.logger.log('GET /weather/cities', 'WeatherController');
    return this.weatherService.getStats();
  }
}