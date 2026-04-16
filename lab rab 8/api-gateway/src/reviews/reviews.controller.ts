import { Controller, Get, Post, Body, Param, Inject, UseGuards, UseInterceptors } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { JwtAuthGuard } from '../guards/jwt-auth.guard';
import { LoggingInterceptor } from '../interceptors/logging.interceptor';

@Controller('reviews')
@UseGuards(JwtAuthGuard)
@UseInterceptors(LoggingInterceptor)
export class ReviewsController {
  constructor(@Inject('REVIEWS_SERVICE') private client: ClientProxy) {}

  // 0. Корневой маршрут — список всех отзывов
  @Get()
  getAllReviews() {
    return this.client.send('list_all_reviews', {});
  }

  // 1. Конкретный отзыв
  @Get('detail/:id')
  getReview(@Param('id') id: string) {
    return this.client.send('get_review', parseInt(id));
  }

  // 2. Отзывы по фильму
  @Get(':movieId')
  listReviewsByMovie(@Param('movieId') movieId: string) {
    return this.client.send('list_reviews_by_movie', parseInt(movieId));
  }

  // 3. Создание отзыва
  @Post()
  createReview(@Body() data: { movieId: number; user: string; text: string }) {
    return this.client.send('create_review', data);
  }
}
