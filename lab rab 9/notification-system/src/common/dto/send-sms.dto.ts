import { IsString, IsOptional } from 'class-validator';

export class SendSmsDto {
  @IsString()
  phone: string;

  @IsString()
  message: string;

  @IsOptional()
  @IsString()
  type?: string;
}