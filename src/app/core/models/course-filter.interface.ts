import { Course, CourseLevel } from './course.interface';
import { CourseStatus } from '../enums/course-status.enum';

export interface CourseFilter {
  searchTerm: string;
  status: CourseStatus | 'All';
  level: CourseLevel | 'All';
  sortBy: keyof Course;
  sortDirection: 'asc' | 'desc';
  page: number;
  pageSize: number;
}