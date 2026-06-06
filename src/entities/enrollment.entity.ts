import {
 Entity,
 PrimaryGeneratedColumn,
 ManyToOne
} from 'typeorm';

import { Student } from './student.entity';
import { Course } from './course.entity';

@Entity()
export class Enrollment {

 @PrimaryGeneratedColumn()
 id!:number;

 @ManyToOne(() => Student)
 student!:Student;

 @ManyToOne(() => Course)
 course!:Course;
}