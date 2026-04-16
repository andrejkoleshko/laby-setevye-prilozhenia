import { Injectable } from '@nestjs/common';
import { Queue } from 'bull';
import { InjectQueue } from '@nestjs/bull';

@Injectable()
export class OrderShippingQueue {
  constructor(
    @InjectQueue('order-shipping')
    private shippingQueue: Queue
  ) {}

  async addJob(data: { orderId: string; address: string; items: any[] }) {
    const job = await this.shippingQueue.add(data, {
      attempts: 3,
      backoff: {
        type: 'exponential',
        delay: 3000
      },
      timeout: 30000,
      removeOnComplete: false
    });
    return job;
  }

  async getProgress(jobId: string) {
    const job = await this.shippingQueue.getJob(jobId);
    if (job) {
      return job.progress();
    }
    return null;
  }

  async getJobCounts() {
    return this.shippingQueue.getJobCounts();
  }
}