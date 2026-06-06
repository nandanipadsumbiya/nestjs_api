import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Admin } from './entities/admin.entity';
import { Student } from './entities/student.entity';
import { Course } from './entities/course.entity';
import { Enrollment } from './entities/enrollment.entity';

import { AdminModule } from './admin/admin.module';
import { StudentModule } from './student/student.module';
import { CourseModule } from './course/course.module';
import { EnrollmentModule } from './enrollment/enrollment.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'NP5337@np',
      database: 'college',

      entities: [
        Admin,
        Student,
        Course,
        Enrollment,
      ],

      synchronize: true,
    }),

    AdminModule,
    StudentModule,
    CourseModule,
    EnrollmentModule,
  ],
})
export class AppModule {}