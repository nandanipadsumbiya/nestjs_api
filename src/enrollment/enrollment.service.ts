import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Enrollment } from '../entities/enrollment.entity';
import { Student } from '../entities/student.entity';
import { Course } from '../entities/course.entity';

@Injectable()
export class EnrollmentService {
  constructor(
    @InjectRepository(Enrollment)
    private enrollmentRepo: Repository<Enrollment>,

    @InjectRepository(Student)
    private studentRepo: Repository<Student>,

    @InjectRepository(Course)
    private courseRepo: Repository<Course>,
  ) {}

  async enroll(studentId: number, courseId: number) {
    const student = await this.studentRepo.findOne({
      where: { id: studentId },
    });

    if (!student) {
      throw new NotFoundException(
        'Student not found',
      );
    }

    const course = await this.courseRepo.findOne({
      where: { id: courseId },
    });

    if (!course) {
      throw new NotFoundException(
        'Course not found',
      );
    }

    const existing =
      await this.enrollmentRepo.findOne({
        where: {
          student: { id: studentId },
          course: { id: courseId },
        },
      });

    if (existing) {
      throw new BadRequestException(
        'Student already enrolled in this course',
      );
    }

    const totalEnrollments =
      await this.enrollmentRepo.count({
        where: {
          course: { id: courseId },
        },
      });

    if (
      totalEnrollments >= course.maxCapacity
    ) {
      throw new BadRequestException(
        'Course capacity reached',
      );
    }

    const enrollment =
      this.enrollmentRepo.create({
        student,
        course,
      });

    return this.enrollmentRepo.save(
      enrollment,
    );
  }

  async getAll() {
    return this.enrollmentRepo.find({
      relations: {
        student: true,
        course: true,
      },
    });
  }
}