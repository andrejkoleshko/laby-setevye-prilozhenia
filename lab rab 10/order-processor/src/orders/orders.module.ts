import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bull';
import { OrderValidationProcessor } from './processors/order-validation.processor';
import { OrderPaymentProcessor } from './processors/order-payment.processor';
import { OrderShippingProcessor } from './processors/order-shipping.processor';
import { OrderValidationQueue } from './queues/order-validation.queue';
import { OrderPaymentQueue } from './queues/order-payment.queue';
import { OrderShippingQueue } from './queues/order-shipping.queue';

@Module({
  imports: [
    BullModule.registerQueue(
      { name: 'order-validation' },
      { name: 'order-payment' },
      { name: 'order-shipping' }
    ),
  ],
  providers: [
    OrderValidationProcessor,
    OrderPaymentProcessor,
    OrderShippingProcessor,
    OrderValidationQueue,
    OrderPaymentQueue,
    OrderShippingQueue,
  ],
  exports: [
    OrderValidationQueue,
    OrderPaymentQueue,
    OrderShippingQueue,
  ],
})
export class OrdersModule {}