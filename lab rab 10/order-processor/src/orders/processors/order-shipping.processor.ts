import { Injectable } from '@nestjs/common';
import { Process, Processor } from '@nestjs/bull';
import { Job } from 'bull';
import { BaseProcessor } from './base.processor';

@Processor('order-shipping')
@Injectable()
export class OrderShippingProcessor extends BaseProcessor {
  constructor() {
    super('OrderShippingProcessor');
  }

  @Process()
  async handleShipping(job: Job<{ orderId: string; address: string; items: any[] }>) {
    const startTime = Date.now();
    this.logJobStart(job);

    try {
      const { orderId, address, items } = job.data;

      job.progress(15);
      this.logJobProgress(job, 15);

      // Симуляция создания накладной
      const trackingNumber = await this.createShippingLabel(orderId);
      
      job.progress(40);
      this.logJobProgress(job, 40);

      // Симуляция передачи в службу доставки
      await this.sendToCourier(trackingNumber, address);
      
      job.progress(70);
      this.logJobProgress(job, 70);

      // Симуляция уведомления клиента
      await this.notifyCustomer(orderId, trackingNumber);
      
      job.progress(100);

      const duration = Date.now() - startTime;
      const result = {
        success: true,
        message: `Order ${orderId} shipped successfully`,
        trackingNumber,
        courier: 'CDEK',
        estimatedDelivery: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
        duration
      };

      this.logJobComplete(job, result);
      return result;
    } catch (error) {
      this.logJobError(job, error);
      throw error;
    }
  }

  private async createShippingLabel(orderId: string): Promise<string> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(`TRK${Math.random().toString(36).substring(2, 10).toUpperCase()}`);
      }, 800);
    });
  }

  private async sendToCourier(trackingNumber: string, address: string): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, 600));
  }

  private async notifyCustomer(orderId: string, trackingNumber: string): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, 400));
  }
}