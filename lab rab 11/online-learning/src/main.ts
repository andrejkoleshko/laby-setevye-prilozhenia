import { NestFactory } from '@nestjs/core';
import { Logger } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(3000);
  Logger.log('🚀 Online Learning API listening on port 3000');
  Logger.log('📚 Available endpoints:');
  Logger.log('   POST   /api/users - Create user');
  Logger.log('   GET    /api/users - Get users');
  Logger.log('   POST   /api/categories - Create category');
  Logger.log('   GET    /api/categories - Get categories');
  Logger.log('   POST   /api/courses - Create course');
  Logger.log('   GET    /api/courses - Get courses');
  Logger.log('   GET    /api/courses/search?q=keyword - Search courses');
  Logger.log('   GET    /api/courses/stats - Get statistics');
}

bootstrap();