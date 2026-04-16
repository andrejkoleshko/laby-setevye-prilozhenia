import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Lesson } from './entities/lesson.entity';
import { Course } from '../courses/entities/course.entity';
import { CreateLessonDto, UpdateLessonDto } from './dto/create-lesson.dto';

@Injectable()
export class LessonsService {
  constructor(
    @InjectRepository(Lesson)
    private lessonsRepository: Repository<Lesson>,
    @InjectRepository(Course)
    private coursesRepository: Repository<Course>,
  ) {}

  async create(courseId: number, createLessonDto: CreateLessonDto): Promise<Lesson> {
    const course = await this.coursesRepository.findOne({
      where: { id: courseId }
    });

    if (!course) {
      throw new NotFoundException(`Course with ID ${courseId} not found`);
    }

    // Определяем порядковый номер урока
    let order = createLessonDto.order;
    if (!order) {
      const lastLesson = await this.lessonsRepository.findOne({
        where: { courseId },
        order: { order: 'DESC' }
      });
      order = lastLesson ? lastLesson.order + 1 : 1;
    }

    const lesson = this.lessonsRepository.create({
      ...createLessonDto,
      order,
      courseId
    });

    return this.lessonsRepository.save(lesson);
  }

  async findAllByCourse(courseId: number) {
    return this.lessonsRepository.find({
      where: { courseId },
      order: { order: 'ASC' }
    });
  }

  async findById(id: number): Promise<Lesson> {
    const lesson = await this.lessonsRepository.findOne({
      where: { id },
      relations: ['course']
    });

    if (!lesson) {
      throw new NotFoundException(`Lesson with ID ${id} not found`);
    }

    return lesson;
  }

  async update(id: number, updateLessonDto: UpdateLessonDto): Promise<Lesson> {
    const lesson = await this.findById(id);
    Object.assign(lesson, updateLessonDto);
    return this.lessonsRepository.save(lesson);
  }

  async delete(id: number): Promise<{ message: string }> {
    const result = await this.lessonsRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Lesson with ID ${id} not found`);
    }
    return { message: 'Lesson deleted successfully' };
  }

  async reorder(courseId: number, lessonIds: number[]): Promise<{ message: string }> {
    for (let i = 0; i < lessonIds.length; i++) {
      await this.lessonsRepository.update(lessonIds[i], { order: i + 1 });
    }
    return { message: 'Lessons reordered successfully' };
  }
}