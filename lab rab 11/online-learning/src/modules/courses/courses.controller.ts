import { Controller, Get, Post, Body, Param, Put, Delete, Query, ParseIntPipe, HttpCode, HttpStatus } from '@nestjs/common';
import { CoursesService } from './courses.service';
import { CreateCourseDto, UpdateCourseDto } from './dto/create-course.dto';

@Controller('api/courses')
export class CoursesController {
  constructor(private readonly coursesService: CoursesService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createCourseDto: CreateCourseDto) {
    return this.coursesService.create(1, createCourseDto);
  }

  @Get()
  async findAll(
    @Query('page') page: string = '1',
    @Query('limit') limit: string = '10'
  ) {
    return this.coursesService.findAll(parseInt(page), parseInt(limit));
  }

  @Get('search')
  async search(
    @Query('q') keyword: string,
    @Query('page') page: string = '1',
    @Query('limit') limit: string = '10'
  ) {
    return this.coursesService.searchCourses(keyword, parseInt(page), parseInt(limit));
  }

  @Get('by-category/:categoryId')
  async findByCategory(
    @Param('categoryId', ParseIntPipe) categoryId: number,
    @Query('page') page: string = '1'
  ) {
    return this.coursesService.findByCategory(categoryId, parseInt(page));
  }

  @Get('by-instructor/:instructorId')
  async findByInstructor(
    @Param('instructorId', ParseIntPipe) instructorId: number,
    @Query('page') page: string = '1'
  ) {
    return this.coursesService.findByInstructor(instructorId, parseInt(page));
  }

  @Get('stats')
  async getStats() {
    return this.coursesService.getStats();
  }

  @Get(':id')
  async findById(@Param('id', ParseIntPipe) id: number) {
    return this.coursesService.findById(id);
  }

  @Get('slug/:slug')
  async findBySlug(@Param('slug') slug: string) {
    return this.coursesService.findBySlug(slug);
  }

  @Put(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateCourseDto: UpdateCourseDto
  ) {
    return this.coursesService.update(id, updateCourseDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  async delete(@Param('id', ParseIntPipe) id: number) {
    return this.coursesService.delete(id);
  }
}