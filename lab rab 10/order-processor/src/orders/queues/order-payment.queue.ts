import { Injectable } from '@nestjs/common';
import { Queue } from 'bull';
import { InjectQueue } from '@nestjs/bull';

@Injectable()
export class OrderPaymentQueue {
  constructor(
    @InjectQueue('order-payment')
    private paymentQueue: Queue
  ) {}

  async addJob(data: { orderId: string; amount: number; paymentMethod: string }) {
    const job = await this.paymentQueue.add(data, {
      attempts: 5,
      backoff: {
        type: 'fixed',
        delay: 5000
      },
      removeOnComplete: true
    });
    return job;
  }

  async getJobCounts() {
    return this.paymentQueue.getJobCounts();
  }
}