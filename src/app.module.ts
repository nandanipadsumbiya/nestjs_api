import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AdminModule } from './admin/admin.module';
import { StudentModule } from './student/student.module';
import { CourseModule } from './course/course.module';
import { EnrollmentModule } from './enrollment/enrollment.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'NP5337@np',
      database: 'college',
      autoLoadEntities: true,
      synchronize: true,
    }),

    AdminModule,
    StudentModule,
    CourseModule,
    EnrollmentModule,
    AuthModule,
  ],
})
export class AppModule {}