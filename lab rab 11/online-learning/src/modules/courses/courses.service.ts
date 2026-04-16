import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Course } from './entities/course.entity';
import { Category } from '../categories/entities/category.entity';
import { User } from '../users/entities/user.entity';
import { CreateCourseDto, UpdateCourseDto } from './dto/create-course.dto';

@Injectable()
export class CoursesService {
  constructor(
    @InjectRepository(Course)
    private coursesRepository: Repository<Course>,
    @InjectRepository(Category)
    private categoriesRepository: Repository<Category>,
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async create(instructorId: number, createCourseDto: CreateCourseDto): Promise<Course> {
    const slug = this.generateSlug(createCourseDto.title);
    
    const course = this.coursesRepository.create({
      ...createCourseDto,
      slug,
      instructorId
    });

    if (createCourseDto.categoryId) {
      const category = await this.categoriesRepository.findOne({
        where: { id: createCourseDto.categoryId }
      });
      if (category) {
        course.category = category;
      }
    }

    return this.coursesRepository.save(course);
  }

  async findAll(page: number = 1, limit: number = 10) {
    const skip = (page - 1) * limit;
    const [courses, total] = await this.coursesRepository.findAndCount({
      where: { published: true },
      skip,
      take: limit,
      relations: ['instructor', 'category', 'lessons'],
      order: { createdAt: 'DESC' }
    });

    return {
      data: courses,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    };
  }

  async findById(id: number): Promise<Course> {
  const course = await this.coursesRepository.findOne({
    where: { id },
    relations: ['instructor', 'category', 'lessons', 'reviews', 'reviews.user', 'enrolledStudents']
  });
  
  if (!course) {
    throw new NotFoundException(`Course with ID ${id} not found`);
  }
  
  // Увеличиваем счетчик просмотров
  course.viewCount += 1;
  await this.coursesRepository.save(course);
  
  return course;
}

  async findBySlug(slug: string): Promise<Course | null> {
    return this.coursesRepository.findOne({
      where: { slug },
      relations: ['instructor', 'category', 'lessons', 'reviews', 'reviews.user']
    });
  }

  async findByCategory(categoryId: number, page: number = 1, limit: number = 10) {
    const skip = (page - 1) * limit;
    const [courses, total] = await this.coursesRepository.findAndCount({
      where: { categoryId, published: true },
      skip,
      take: limit,
      relations: ['instructor', 'category'],
      order: { createdAt: 'DESC' }
    });

    return {
      data: courses,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    };
  }

  async findByInstructor(instructorId: number, page: number = 1, limit: number = 10) {
    const skip = (page - 1) * limit;
    const [courses, total] = await this.coursesRepository.findAndCount({
      where: { instructorId },
      skip,
      take: limit,
      relations: ['category', 'lessons'],
      order: { createdAt: 'DESC' }
    });

    return {
      data: courses,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    };
  }

  async searchCourses(keyword: string, page: number = 1, limit: number = 10) {
    const skip = (page - 1) * limit;
    
    const query = this.coursesRepository
      .createQueryBuilder('course')
      .leftJoinAndSelect('course.instructor', 'instructor')
      .leftJoinAndSelect('course.category', 'category')
      .where('course.published = :published', { published: true })
      .andWhere(
        'course.title LIKE :keyword OR course.description LIKE :keyword OR course.shortDescription LIKE :keyword',
        { keyword: `%${keyword}%` }
      )
      .orderBy('course.createdAt', 'DESC')
      .skip(skip)
      .take(limit);

    const [courses, total] = await query.getManyAndCount();

    return {
      data: courses,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    };
  }

  async update(id: number, updateCourseDto: UpdateCourseDto): Promise<Course> {
    const course = await this.findById(id);
    Object.assign(course, updateCourseDto);
    return this.coursesRepository.save(course);
  }

  async delete(id: number): Promise<{ message: string }> {
    const result = await this.coursesRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Course with ID ${id} not found`);
    }
    return { message: 'Course deleted successfully' };
  }

  async getStats() {
    const totalCourses = await this.coursesRepository.count({ where: { published: true } });
    const totalStudents = await this.coursesRepository
      .createQueryBuilder('course')
      .leftJoin('course.enrolledStudents', 'student')
      .select('COUNT(DISTINCT student.id)', 'count')
      .getRawOne();
    
    const averageRating = await this.coursesRepository
      .createQueryBuilder('course')
      .leftJoin('course.reviews', 'review')
      .select('AVG(review.rating)', 'avg')
      .where('course.published = :published', { published: true })
      .getRawOne();

    return {
      totalCourses,
      totalStudents: parseInt(totalStudents?.count || '0'),
      averageRating: parseFloat(averageRating?.avg || '0').toFixed(1)
    };
  }

  private generateSlug(title: string): string {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .substring(0, 200);
  }
}