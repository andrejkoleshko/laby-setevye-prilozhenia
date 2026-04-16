export class WeatherResponseDto {
  city: string;
  temperature: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  conditions: string;
  timestamp: Date;
  fromCache: boolean;
}