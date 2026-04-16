import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { join } from 'path';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Добавляем middleware для корневого пути
  const expressApp = app.getHttpAdapter().getInstance();
  expressApp.get('/', (req, res) => {
    res.sendFile(join(process.cwd(), 'public', 'index.html'));
  });
  
  await app.listen(3000);
  console.log('🚀 Server running on http://localhost:3000');
  console.log('📊 GraphQL on http://localhost:3000/graphql');
  console.log('💬 Chat on http://localhost:3000');
}

bootstrap();