import {
  Controller,
  Post,
  Get,
  Body,
} from '@nestjs/common';

import { EnrollmentService } from './enrollment.service';
import { CreateEnrollmentDto } from './dto/create-enrollment.dto';

@Controller('enrollment')
export class EnrollmentController {
  constructor(
    private readonly enrollmentService: EnrollmentService,
  ) {}

  @Post()
  enroll(
    @Body() dto: CreateEnrollmentDto,
  ) {
    return this.enrollmentService.enroll(
      dto.studentId,
      dto.courseId,
    );
  }

  @Get()
  getAll() {
    return this.enrollmentService.getAll();
  }
}