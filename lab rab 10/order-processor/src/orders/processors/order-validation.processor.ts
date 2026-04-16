import { Injectable } from '@nestjs/common';
import { Process, Processor } from '@nestjs/bull';
import { Job } from 'bull';
import { BaseProcessor } from './base.processor';
import { CreateOrderDto } from '../../common/dto/create-order.dto';

@Processor('order-validation')
@Injectable()
export class OrderValidationProcessor extends BaseProcessor {
  constructor() {
    super('OrderValidationProcessor');
  }

  @Process()
  async handleValidation(job: Job<CreateOrderDto>) {
    const startTime = Date.now();
    this.logJobStart(job);

    try {
      // ТЕСТОВАЯ ОШИБКА для демонстрации повторных попыток
      // Удалить после тестирования
      if (job.data.customerName === 'ТестОшибка') {
        throw new Error('Симуляция ошибки валидации заказа');
      }
      // Конец тестового блока

      const { customerName, customerEmail, items, priority } = job.data;

      job.progress(20);
      this.logJobProgress(job, 20);

      // Симуляция проверки адреса
      await this.validateAddress(job.data.shippingAddress);
      
      job.progress(50);
      this.logJobProgress(job, 50);

      // Симуляция проверки товаров
      await this.validateItems(items);
      
      job.progress(80);
      this.logJobProgress(job, 80);

      // Симуляция проверки платежной информации
      await this.validatePayment(job.data.paymentMethod);
      
      job.progress(100);

      const duration = Date.now() - startTime;
      const result = {
        success: true,
        message: `Order from ${customerName} validated successfully`,
        orderData: job.data,
        priority,
        validatedAt: new Date(),
        duration
      };

      this.logJobComplete(job, result);
      return result;
    } catch (error) {
      this.logJobError(job, error);
      throw error;
    }
  }

  private async validateAddress(address: string): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, 500));
  }

  private async validateItems(items: any[]): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, 800));
  }

  private async validatePayment(paymentMethod: string): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, 400));
  }
}