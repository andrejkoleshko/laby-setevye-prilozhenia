import { Controller, Post, Get, Body, Param, HttpCode, HttpStatus, Logger } from '@nestjs/common';
import { ApiService } from './api.service';
import { CreateOrderDto } from '../common/dto/create-order.dto';

@Controller('api/orders')
export class ApiController {
  private readonly logger = new Logger(ApiController.name);

  constructor(private readonly apiService: ApiService) {}

  @Post()
  @HttpCode(HttpStatus.ACCEPTED)
  async createOrder(@Body() createOrderDto: CreateOrderDto) {
    this.logger.log(`Received order request from ${createOrderDto.customerName}`);
    return this.apiService.submitOrder(createOrderDto);
  }

  @Post(':id/payment')
  @HttpCode(HttpStatus.ACCEPTED)
  async processPayment(
    @Param('id') id: string,
    @Body() body: { amount: number; paymentMethod: string }
  ) {
    this.logger.log(`Payment request for order ${id}`);
    return this.apiService.processPayment(id, body.amount, body.paymentMethod);
  }

  @Post(':id/shipping')
  @HttpCode(HttpStatus.ACCEPTED)
  async processShipping(
    @Param('id') id: string,
    @Body() body: { address: string; items: any[] }
  ) {
    this.logger.log(`Shipping request for order ${id}`);
    return this.apiService.processShipping(id, body.address, body.items);
  }

  @Get('stats')
  async getStats() {
    return this.apiService.getQueueStats();
  }

  @Get('shipping/:jobId/progress')
  async getShippingProgress(@Param('jobId') jobId: string) {
    return this.apiService.getShippingProgress(jobId);
  }
}