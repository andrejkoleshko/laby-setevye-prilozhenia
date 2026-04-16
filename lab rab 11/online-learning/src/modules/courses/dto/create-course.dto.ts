import { IsString, IsNumber, Min, Max, IsOptional, IsBoolean, IsEnum, MinLength, MaxLength } from 'class-validator';
import { DifficultyLevel } from '../entities/course.entity';

export class CreateCourseDto {
  @IsString()
  @MinLength(5)
  @MaxLength(255)
  title: string;

  @IsString()
  description: string;

  @IsString()
  @IsOptional()
  shortDescription?: string;

  @IsNumber()
  @Min(0)
  @Max(99999)
  @IsOptional()
  price?: number;

  @IsEnum(DifficultyLevel)
  @IsOptional()
  difficulty?: DifficultyLevel;

  @IsNumber()
  @Min(0)
  @IsOptional()
  duration?: number;

  @IsBoolean()
  @IsOptional()
  published?: boolean;

  @IsNumber()
  categoryId?: number;
}

export class UpdateCourseDto {
  @IsString()
  @IsOptional()
  title?: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsNumber()
  @IsOptional()
  price?: number;

  @IsBoolean()
  @IsOptional()
  published?: boolean;
}