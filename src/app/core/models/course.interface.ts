import { CourseStatus } from '../enums/course-status.enum';

export interface Course {
  id: number;
  name: string;
  description: string;
  instructor: string;
  duration: number;
  status: CourseStatus;
  startDate: string;
  endDate: string;
  enrolledStudents: number;
  maxStudents: number;
  category: string;
  level: CourseLevel;
}

export type CourseLevel = 'Beginner' | 'Intermediate' | 'Advanced';