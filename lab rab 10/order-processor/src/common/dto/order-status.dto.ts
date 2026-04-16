import { IsEnum, IsString, IsOptional, IsDateString } from 'class-validator';
import { OrderStatus } from '../enums/order-status.enum';

export class OrderStatusDto {
  @IsEnum(OrderStatus)
  status: OrderStatus;

  @IsString()
  @IsOptional()
  message?: string;

  @IsDateString()
  @IsOptional()
  timestamp?: Date;

  @IsString()
  @IsOptional()
  orderId?: string;
}

export class OrderStatusUpdateDto {
  @IsEnum(OrderStatus)
  status: OrderStatus;

  @IsString()
  @IsOptional()
  reason?: string;

  @IsString()
  @IsOptional()
  updatedBy?: string;
}

export class OrderStatusResponseDto {
  orderId: string;
  previousStatus: OrderStatus;
  currentStatus: OrderStatus;
  updatedAt: Date;
  message: string;
  trackingNumber?: string;
}