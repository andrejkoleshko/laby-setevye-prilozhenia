import { Injectable, Logger } from '@nestjs/common';
import { OrderValidationQueue } from '../orders/queues/order-validation.queue';
import { OrderPaymentQueue } from '../orders/queues/order-payment.queue';
import { OrderShippingQueue } from '../orders/queues/order-shipping.queue';
import { CreateOrderDto } from '../common/dto/create-order.dto';

@Injectable()
export class ApiService {
  private readonly logger = new Logger(ApiService.name);

  constructor(
    private validationQueue: OrderValidationQueue,
    private paymentQueue: OrderPaymentQueue,
    private shippingQueue: OrderShippingQueue,
  ) {}

  async submitOrder(orderData: CreateOrderDto) {
    this.logger.log(`Submitting order for ${orderData.customerName}`);
    const job = await this.validationQueue.addJob(orderData);
    return {
      jobId: job.id,
      message: 'Order submitted for validation',
      status: 'pending',
      orderData: {
        customerName: orderData.customerName,
        totalItems: orderData.items.length,
      },
    };
  }

  async processPayment(orderId: string, amount: number, paymentMethod: string) {
    this.logger.log(`Processing payment for order ${orderId}`);
    const job = await this.paymentQueue.addJob({ orderId, amount, paymentMethod });
    return {
      jobId: job.id,
      message: 'Payment processing started',
      orderId,
      amount,
    };
  }

  async processShipping(orderId: string, address: string, items: any[]) {
    this.logger.log(`Processing shipping for order ${orderId}`);
    const job = await this.shippingQueue.addJob({ orderId, address, items });
    return {
      jobId: job.id,
      message: 'Shipping processing started',
      orderId,
    };
  }

  async getShippingProgress(jobId: string) {
    return this.shippingQueue.getProgress(jobId);
  }

  async getQueueStats() {
    const validationStats = await this.validationQueue.getJobCounts();
    const paymentStats = await this.paymentQueue.getJobCounts();
    const shippingStats = await this.shippingQueue.getJobCounts();
    
    return {
      validation: validationStats,
      payment: paymentStats,
      shipping: shippingStats,
      message: 'Queue statistics retrieved',
    };
  }
}