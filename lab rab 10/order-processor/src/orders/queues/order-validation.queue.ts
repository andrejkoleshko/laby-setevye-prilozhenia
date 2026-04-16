import { Injectable } from '@nestjs/common';
import { Queue } from 'bull';
import { InjectQueue } from '@nestjs/bull';
import { CreateOrderDto } from '../../common/dto/create-order.dto';

@Injectable()
export class OrderValidationQueue {
  constructor(
    @InjectQueue('order-validation')
    private validationQueue: Queue
  ) {}

  async addJob(data: CreateOrderDto, options?: any) {
    const job = await this.validationQueue.add(data, {
      attempts: 3,
      backoff: {
        type: 'exponential',
        delay: 2000
      },
      removeOnComplete: false,
      ...options
    });
    return job;
  }

  async getJobCounts() {
    return this.validationQueue.getJobCounts();
  }
}