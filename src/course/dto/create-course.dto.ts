import { IsString, IsNumber } from 'class-validator';

export class CreateCourseDto {

  @IsString()
  courseName!: string;

  @IsNumber()
  maxCapacity!: number;
}