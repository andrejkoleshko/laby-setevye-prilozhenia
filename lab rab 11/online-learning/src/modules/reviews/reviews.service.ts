import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Review } from './entities/review.entity';
import { Course } from '../courses/entities/course.entity';
import { User } from '../users/entities/user.entity';
import { CreateReviewDto } from './dto/create-review.dto';

@Injectable()
export class ReviewsService {
  constructor(
    @InjectRepository(Review)
    private reviewsRepository: Repository<Review>,
    @InjectRepository(Course)
    private coursesRepository: Repository<Course>,
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async create(courseId: number, userId: number, createReviewDto: CreateReviewDto): Promise<Review> {
    const course = await this.coursesRepository.findOne({
      where: { id: courseId }
    });

    if (!course) {
      throw new NotFoundException(`Course with ID ${courseId} not found`);
    }

    const user = await this.usersRepository.findOne({
      where: { id: userId }
    });

    if (!user) {
      throw new NotFoundException(`User with ID ${userId} not found`);
    }

    // Проверка, оставлял ли пользователь уже отзыв на этот курс
    const existingReview = await this.reviewsRepository.findOne({
      where: { courseId, userId }
    });

    if (existingReview) {
      throw new Error('User has already reviewed this course');
    }

    const review = this.reviewsRepository.create({
      ...createReviewDto,
      courseId,
      userId
    });

    return this.reviewsRepository.save(review);
  }

  async findAllByCourse(courseId: number) {
    return this.reviewsRepository.find({
      where: { courseId },
      relations: ['user'],
      order: { createdAt: 'DESC' }
    });
  }

  async findById(id: number): Promise<Review> {
    const review = await this.reviewsRepository.findOne({
      where: { id },
      relations: ['user', 'course']
    });

    if (!review) {
      throw new NotFoundException(`Review with ID ${id} not found`);
    }

    return review;
  }

  async delete(id: number): Promise<{ message: string }> {
    const result = await this.reviewsRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Review with ID ${id} not found`);
    }
    return { message: 'Review deleted successfully' };
  }

  async getAverageRating(courseId: number): Promise<{ averageRating: number; totalReviews: number }> {
    const result = await this.reviewsRepository
      .createQueryBuilder('review')
      .select('AVG(review.rating)', 'averageRating')
      .addSelect('COUNT(review.id)', 'totalReviews')
      .where('review.courseId = :courseId', { courseId })
      .getRawOne();

    return {
      averageRating: parseFloat(result?.averageRating || '0'),
      totalReviews: parseInt(result?.totalReviews || '0')
    };
  }

  async getRecentReviews(limit: number = 5) {
    return this.reviewsRepository.find({
      relations: ['user', 'course'],
      order: { createdAt: 'DESC' },
      take: limit
    });
  }
}