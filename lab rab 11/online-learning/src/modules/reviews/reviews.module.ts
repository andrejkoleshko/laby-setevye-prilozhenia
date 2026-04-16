import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Review } from './entities/review.entity';
import { Course } from '../courses/entities/course.entity';
import { User } from '../users/entities/user.entity';
import { ReviewsService } from './reviews.service';
import { ReviewsController, GlobalReviewsController } from './reviews.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Review, Course, User])],
  providers: [ReviewsService],
  controllers: [ReviewsController, GlobalReviewsController],
  exports: [ReviewsService],
})
export class ReviewsModule {}