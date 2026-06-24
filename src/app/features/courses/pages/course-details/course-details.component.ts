import { CommonModule } from "@angular/common";
import { Component, OnInit, ChangeDetectorRef } from "@angular/core";
import { RouterModule, ActivatedRoute } from "@angular/router";
import { Course } from "../../../../core/models";
import { CourseService, NotificationService, LoadingService } from "../../../../core/services";
import { StatusBadgeComponent } from "../../../../shared";

@Component({
  selector: 'app-course-details',
  standalone: true,
  imports: [CommonModule, RouterModule, StatusBadgeComponent],
  templateUrl: './course-details.component.html',
  styleUrls: ['./course-details.component.scss']
})
export class CourseDetailsComponent implements OnInit {
  course?: Course;

  constructor(
    private route: ActivatedRoute,
    private courseService: CourseService,
    private notificationService: NotificationService,
    private loadingService: LoadingService,
    private cdr: ChangeDetectorRef 
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.loadCourse(id);
    }
  }

  private loadCourse(id: number): void {
    this.loadingService.show();
    this.courseService.getCourseById(id).subscribe({
      next: (course) => {
        this.course = course;
        this.loadingService.hide();
        this.cdr.markForCheck();  
        if (!course) {
          this.notificationService.error('Course not found');
        }
      },
      error: () => {
        this.loadingService.hide();
        this.notificationService.error('Failed to load course details');
        this.cdr.markForCheck();
      }
    });
  }
}