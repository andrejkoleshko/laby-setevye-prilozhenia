import { Controller } from '@nestjs/common';
import { MessagePattern, EventPattern, Payload } from '@nestjs/microservices';
import { ReviewsService } from './reviews.service';

@Controller()
export class ReviewsMicroController {
  constructor(private readonly reviewsService: ReviewsService) {}

  @MessagePattern('create_review')
  createReview(data: any) {
    return this.reviewsService.createReview(data);
  }

  @MessagePattern('get_review')
  getReview(id: number) {
    return this.reviewsService.getReview(id);
  }

  @MessagePattern('list_reviews_by_movie')
  listReviewsByMovie(movieId: number) {
    return this.reviewsService.listReviewsByMovie(movieId);
  }

  @MessagePattern('list_all_reviews')
  listAllReviews() {
    return this.reviewsService.listAllReviews();
  }

  // Новый обработчик события
  @EventPattern('movie_created')
  handleMovieCreated(@Payload() movie: any) {
    console.log('[RabbitMQ] Received movie_created event:', movie);
  }
}
