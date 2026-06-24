import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { Course, CourseFilter, PaginatedResult } from '../models';
import { MOCK_COURSES } from '../data/mock-courses';

@Injectable({
  providedIn: 'root'
})
export class CourseService {
  private courses: Course[] = [...MOCK_COURSES];

  getCourses(filter: CourseFilter): Observable<PaginatedResult<Course>> {
    let filtered = this.filterCourses(filter);
    filtered = this.sortCourses(filtered, filter.sortBy, filter.sortDirection);
    
    const total = filtered.length;
    const totalPages = Math.ceil(total / filter.pageSize);
    const startIndex = (filter.page - 1) * filter.pageSize;
    const paginatedData = filtered.slice(startIndex, startIndex + filter.pageSize);

    return of({
      data: paginatedData,
      total,
      page: filter.page,
      pageSize: filter.pageSize,
      totalPages
    }).pipe(delay(500));
  }

  getCourseById(id: number): Observable<Course | undefined> {
    return of(this.courses.find(c => c.id === id)).pipe(delay(300));
  }

  addCourse(courseData: Omit<Course, 'id'>): Observable<Course> {
    const newCourse: Course = { ...courseData, id: this.generateId() };
    this.courses.unshift(newCourse);
    return of(newCourse).pipe(delay(300));
  }

  updateCourse(id: number, courseData: Partial<Course>): Observable<Course> {
    const index = this.courses.findIndex(c => c.id === id);
    if (index === -1) throw new Error('Course not found');
    this.courses[index] = { ...this.courses[index], ...courseData };
    return of(this.courses[index]).pipe(delay(300));
  }

  deleteCourse(id: number): Observable<boolean> {
    const index = this.courses.findIndex(c => c.id === id);
    if (index !== -1) {
      this.courses.splice(index, 1);
      return of(true).pipe(delay(300));
    }
    return of(false).pipe(delay(300));
  }

  private filterCourses(filter: CourseFilter): Course[] {
    return this.courses.filter(course => {
      const matchSearch = !filter.searchTerm ||
        course.name.toLowerCase().includes(filter.searchTerm.toLowerCase()) ||
        course.description.toLowerCase().includes(filter.searchTerm.toLowerCase()) ||
        course.instructor.toLowerCase().includes(filter.searchTerm.toLowerCase());

      const matchStatus = filter.status === 'All' || course.status === filter.status;
      const matchLevel = filter.level === 'All' || course.level === filter.level;

      return matchSearch && matchStatus && matchLevel;
    });
  }

  private sortCourses(courses: Course[], sortBy: keyof Course, direction: 'asc' | 'desc'): Course[] {
    return [...courses].sort((a, b) => {
      const aVal = a[sortBy];
      const bVal = b[sortBy];

      if (typeof aVal === 'string' && typeof bVal === 'string') {
        return direction === 'asc'
          ? aVal.localeCompare(bVal)
          : bVal.localeCompare(aVal);
      }

      if (typeof aVal === 'number' && typeof bVal === 'number') {
        return direction === 'asc' ? aVal - bVal : bVal - aVal;
      }

      return 0;
    });
  }

  private generateId(): number {
    return Math.max(...this.courses.map(c => c.id), 0) + 1;
  }
}