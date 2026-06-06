import { Controller, Post, Get, Body } from '@nestjs/common';

import { StudentService } from './student.service';
import { CreateStudentDto } from './dto/create-student.dto';

@Controller('student')
export class StudentController {

  constructor(
    private readonly studentService: StudentService,
  ) {}

  @Post()
  create(@Body() dto: CreateStudentDto) {
    return this.studentService.create(dto as any);
  }

  @Get()
  findAll() {
    return this.studentService.findAll();
  }
}