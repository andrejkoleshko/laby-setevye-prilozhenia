import { NestFactory } from '@nestjs/core';
import { ValidationPipe, Logger } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  app.useGlobalPipes(new ValidationPipe({
    transform: true,
    whitelist: true,
  }));
  
  app.enableCors();
  
  await app.listen(3000);
  Logger.log('🚀 Order Processor API listening on port 3000');
  Logger.log('📝 Available endpoints:');
  Logger.log('   POST   /api/orders - Create order');
  Logger.log('   POST   /api/orders/:id/payment - Process payment');
  Logger.log('   POST   /api/orders/:id/shipping - Process shipping');
  Logger.log('   GET    /api/orders/stats - Queue statistics');
  Logger.log('   GET    /api/orders/shipping/:jobId/progress - Shipping progress');
}

bootstrap();