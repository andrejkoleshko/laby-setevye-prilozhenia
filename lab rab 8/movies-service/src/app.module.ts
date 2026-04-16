import { Module } from '@nestjs/common';
import { CacheModule } from '@nestjs/cache-manager';
import { MoviesController } from './movies/movies.controller';
import { MoviesService } from './movies/movies.service';
import { HealthController } from './health/health.controller';

@Module({
  imports: [
    CacheModule.register({
      ttl: 60, // 60 секунд
      max: 100,
      isGlobal: true,
    }),
  ],
  controllers: [MoviesController, HealthController],
  providers: [MoviesService],
})
export class AppModule {}
