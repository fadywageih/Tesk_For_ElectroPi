import { CommonModule } from "@angular/common";
import { Component, OnInit, ChangeDetectorRef } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";
import { CourseStatus } from "../../../../core/enums";
import { Course, CourseFilter, TableColumn } from "../../../../core/models";
import { CourseService, NotificationService, LoadingService } from "../../../../core/services";
import { DataTableComponent, ConfirmDialogComponent } from "../../../../shared";

@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    DataTableComponent,
    ConfirmDialogComponent
  ],
  templateUrl: './course-list.component.html',
  styleUrls: ['./course-list.component.scss']
})
export class CourseListComponent implements OnInit {
  courses: Course[] = [];
  totalItems = 0;

  filter: CourseFilter = {
    searchTerm: '',
    status: 'All',
    level: 'All',
    sortBy: 'name',
    sortDirection: 'asc',
    page: 1,
    pageSize: 5
  };

  courseStatuses = Object.values(CourseStatus);

  columns: TableColumn[] = [
    { key: 'name', label: 'Course Name', sortable: true, width: '20%' },
    { key: 'instructor', label: 'Instructor', sortable: true, width: '15%' },
    { key: 'category', label: 'Category', sortable: true, width: '10%' },
    { key: 'duration', label: 'Duration (hrs)', sortable: true, width: '10%' },
    { key: 'status', label: 'Status', sortable: true, type: 'status', width: '10%' },
    { key: 'enrolledStudents', label: 'Enrolled', sortable: true, width: '10%' },
    { key: 'actions', label: 'Actions', type: 'actions', width: '15%' }
  ];

  deleteDialogVisible = false;
  selectedCourse: Course | null = null;
  isDeleting = false;

  constructor(
    private courseService: CourseService,
    private notificationService: NotificationService,
    private loadingService: LoadingService,
    private cdr: ChangeDetectorRef  
  ) {}

  ngOnInit(): void {
    this.loadCourses();  
  }

  loadCourses(): void {
    this.loadingService.show();
    this.courseService.getCourses(this.filter).subscribe({
      next: (result) => {
        this.courses = result.data;
        this.totalItems = result.total;
        this.loadingService.hide();
        this.cdr.markForCheck();   
      },
      error: () => {
        this.loadingService.hide();
        this.notificationService.error('Failed to load courses');
        this.cdr.markForCheck();
      }
    });
  }

  onSearch(): void {
    this.filter.page = 1;
    this.loadCourses();
  }

  onFilterChange(): void {
    this.filter.page = 1;
    this.loadCourses();
  }

  onPageChange(page: number): void {
    this.filter.page = page;
    this.loadCourses();
  }

  onSortChange(sort: { column: string; direction: 'asc' | 'desc' }): void {
    this.filter.sortBy = sort.column as keyof Course;
    this.filter.sortDirection = sort.direction;
    this.loadCourses();
  }

  resetFilters(): void {
    this.filter = {
      searchTerm: '',
      status: 'All',
      level: 'All',
      sortBy: 'name',
      sortDirection: 'asc',
      page: 1,
      pageSize: 5
    };
    this.loadCourses();
  }

  confirmDelete(course: Course): void {
    this.selectedCourse = course;
    this.deleteDialogVisible = true;
  }

  deleteCourse(): void {
    if (!this.selectedCourse) return;
    this.isDeleting = true;
    this.courseService.deleteCourse(this.selectedCourse.id).subscribe({
      next: (success) => {
        this.isDeleting = false;
        this.deleteDialogVisible = false;
        if (success) {
          this.notificationService.success(`"${this.selectedCourse?.name}" deleted successfully`);
          this.loadCourses();
        } else {
          this.notificationService.error('Failed to delete course');
        }
        this.cdr.markForCheck();
      },
      error: () => {
        this.isDeleting = false;
        this.notificationService.error('An error occurred while deleting');
        this.cdr.markForCheck();
      }
    });
  }
}