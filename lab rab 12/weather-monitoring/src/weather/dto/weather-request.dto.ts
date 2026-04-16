import { IsOptional, IsString, IsNumber, Min, Max } from 'class-validator';

export class WeatherRequestDto {
  @IsString()
  @IsOptional()
  city?: string;

  @IsNumber()
  @IsOptional()
  @Min(-90)
  @Max(90)
  lat?: number;

  @IsNumber()
  @IsOptional()
  @Min(-180)
  @Max(180)
  lon?: number;
}