import { Injectable } from '@nestjs/common';
import { Process, Processor } from '@nestjs/bull';
import { Job } from 'bull';
import { BaseProcessor } from './base.processor';

@Processor('order-payment')
@Injectable()
export class OrderPaymentProcessor extends BaseProcessor {
  constructor() {
    super('OrderPaymentProcessor');
  }

  @Process()
  async handlePayment(job: Job<{ orderId: string; amount: number; paymentMethod: string }>) {
    const startTime = Date.now();
    this.logJobStart(job);

    try {
      const { orderId, amount, paymentMethod } = job.data;

      job.progress(10);
      this.logJobProgress(job, 10);

      // Симуляция связи с платежным шлюзом
      await this.connectToPaymentGateway(paymentMethod);
      
      job.progress(40);
      this.logJobProgress(job, 40);

      // Симуляция обработки платежа
      const transactionId = await this.processPayment(orderId, amount, paymentMethod);
      
      job.progress(80);
      this.logJobProgress(job, 80);

      // Симуляция подтверждения
      await this.confirmPayment(transactionId);
      
      job.progress(100);

      const duration = Date.now() - startTime;
      const result = {
        success: true,
        message: `Payment for order ${orderId} processed successfully`,
        transactionId,
        amount,
        paymentMethod,
        completedAt: new Date(),
        duration
      };

      this.logJobComplete(job, result);
      return result;
    } catch (error) {
      this.logJobError(job, error);
      throw error;
    }
  }

  private async connectToPaymentGateway(paymentMethod: string): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, 600));
  }

  private async processPayment(orderId: string, amount: number, method: string): Promise<string> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(`TXN_${Date.now()}_${Math.random().toString(36).substring(7)}`);
      }, 1000);
    });
  }

  private async confirmPayment(transactionId: string): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, 300));
  }
}