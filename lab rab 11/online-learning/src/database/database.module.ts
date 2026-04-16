import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../modules/users/entities/user.entity';
import { Category } from '../modules/categories/entities/category.entity';
import { Course } from '../modules/courses/entities/course.entity';
import { Lesson } from '../modules/lessons/entities/lesson.entity';
import { Review } from '../modules/reviews/entities/review.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'learning.db',
      entities: [User, Category, Course, Lesson, Review],
      synchronize: true,
      logging: false,
    }),
  ],
})
export class DatabaseModule {}