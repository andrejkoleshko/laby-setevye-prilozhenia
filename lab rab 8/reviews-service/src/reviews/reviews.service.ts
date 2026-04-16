import { Injectable, Inject } from '@nestjs/common';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import { Review } from './review.interface';

@Injectable()
export class ReviewsService {
  private reviews: Review[] = [];
  private nextId = 1;

  constructor(
    @Inject('MOVIES_SERVICE') private readonly moviesClient: ClientProxy,
  ) {}

  async createReview(data: { movieId: number; user: string; text: string }): Promise<Review> {
    try {
      // Проверяем фильм
      await firstValueFrom(
        this.moviesClient.send('get_movie', data.movieId),
      );

      const review: Review = {
        id: this.nextId++,
        ...data,
        createdAt: new Date(),
      };

      this.reviews.push(review);
      return review;

    } catch (err: any) {
      if (err.getError) {
        throw new RpcException(err.getError());
      }

      if (err.statusCode && err.message) {
        throw new RpcException({
          statusCode: err.statusCode,
          message: err.message,
        });
      }

      throw new RpcException({
        statusCode: 500,
        message: 'Unknown error in ReviewsService',
      });
    }
  }

  getReview(id: number): Review | null {
    return this.reviews.find(r => r.id === id) || null;
  }

  listReviewsByMovie(movieId: number): Review[] {
    return this.reviews.filter(r => r.movieId === movieId);
  }

  listAllReviews(): Review[] {
    return this.reviews;
  }
}
