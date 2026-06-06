import { Controller, Post, Get, Body } from '@nestjs/common';

import { CourseService } from './course.service';
import { CreateCourseDto } from './dto/create-course.dto';

@Controller('course')
export class CourseController {

  constructor(
    private readonly courseService: CourseService,
  ) {}

  @Post()
  create(@Body() dto: CreateCourseDto) {
    return this.courseService.create(dto as any);
  }

  @Get()
  findAll() {
    return this.courseService.findAll();
  }
}