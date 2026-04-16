import { Controller, Get, Post, Body, Param, Delete, Query, ParseIntPipe, HttpCode, HttpStatus } from '@nestjs/common';
import { ReviewsService } from './reviews.service';
import { CreateReviewDto } from './dto/create-review.dto';

@Controller('api/courses/:courseId/reviews')
export class ReviewsController {
  constructor(private readonly reviewsService: ReviewsService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(
    @Param('courseId', ParseIntPipe) courseId: number,
    @Body() createReviewDto: CreateReviewDto
  ) {
    return this.reviewsService.create(courseId, 1, createReviewDto);
  }

  @Get()
  async findAllByCourse(@Param('courseId', ParseIntPipe) courseId: number) {
    return this.reviewsService.findAllByCourse(courseId);
  }

  @Get('stats')
  async getAverageRating(@Param('courseId', ParseIntPipe) courseId: number) {
    return this.reviewsService.getAverageRating(courseId);
  }

  @Get(':id')
  async findById(@Param('id', ParseIntPipe) id: number) {
    return this.reviewsService.findById(id);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  async delete(@Param('id', ParseIntPipe) id: number) {
    return this.reviewsService.delete(id);
  }
}

// Дополнительный контроллер для глобальных запросов к отзывам
@Controller('api/reviews')
export class GlobalReviewsController {
  constructor(private readonly reviewsService: ReviewsService) {}

  @Get('recent')
  async getRecentReviews(@Query('limit') limit: string = '5') {
    return this.reviewsService.getRecentReviews(parseInt(limit));
  }
}