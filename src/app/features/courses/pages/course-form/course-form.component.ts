import { CommonModule } from "@angular/common";
import { Component, OnInit, ChangeDetectorRef } from "@angular/core";
import { ReactiveFormsModule, FormGroup, FormBuilder, Validators } from "@angular/forms";
import { RouterModule, ActivatedRoute, Router } from "@angular/router";
import { CourseStatus } from "../../../../core/enums";
import { CourseService, NotificationService, LoadingService } from "../../../../core/services";

@Component({
  selector: 'app-course-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './course-form.component.html',
  styleUrls: ['./course-form.component.scss']
})
export class CourseFormComponent implements OnInit {
  courseForm!: FormGroup;
  isEditMode = false;
  isSubmitting = false;
  courseId?: number;
  courseStatuses = Object.values(CourseStatus);

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private courseService: CourseService,
    private notificationService: NotificationService,
    private loadingService: LoadingService,
    private cdr: ChangeDetectorRef  
  ) {}

  get f() {
    return this.courseForm.controls;
  }

  ngOnInit(): void {
    this.createForm();
    this.courseId = Number(this.route.snapshot.paramMap.get('id'));
    if (this.courseId) {
      this.isEditMode = true;
      this.loadCourse(this.courseId);
    }
  }

  private createForm(): void {
    this.courseForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', [Validators.required, Validators.minLength(10)]],
      instructor: ['', Validators.required],
      duration: [null, [Validators.required, Validators.min(1)]],
      status: ['', Validators.required],
      startDate: ['', Validators.required],
      endDate: ['', Validators.required],
      enrolledStudents: [0],
      maxStudents: [null, [Validators.required, Validators.min(1)]],
      category: ['', Validators.required],
      level: ['', Validators.required]
    });
  }

  private loadCourse(id: number): void {
    this.loadingService.show();
    this.courseService.getCourseById(id).subscribe({
      next: (course) => {
        if (course) {
          this.courseForm.patchValue(course);
        } else {
          this.notificationService.error('Course not found');
          this.router.navigate(['/courses']);
        }
        this.loadingService.hide();
        this.cdr.markForCheck();  
      },
      error: () => {
        this.loadingService.hide();
        this.notificationService.error('Failed to load course data');
        this.router.navigate(['/courses']);
        this.cdr.markForCheck();
      }
    });
  }

  onSubmit(): void {
    if (this.courseForm.invalid || this.isSubmitting) return;
    this.isSubmitting = true;
    const formValue = this.courseForm.value;

    if (this.isEditMode && this.courseId) {
      this.courseService.updateCourse(this.courseId, formValue).subscribe({
        next: () => {
          this.notificationService.success('Course updated successfully');
          this.router.navigate(['/courses']);
          this.cdr.markForCheck();
        },
        error: () => {
          this.isSubmitting = false;
          this.notificationService.error('Failed to update course');
          this.cdr.markForCheck();
        }
      });
    } else {
      this.courseService.addCourse(formValue).subscribe({
        next: () => {
          this.notificationService.success('Course added successfully');
          this.router.navigate(['/courses']);
          this.cdr.markForCheck();
        },
        error: () => {
          this.isSubmitting = false;
          this.notificationService.error('Failed to add course');
          this.cdr.markForCheck();
        }
      });
    }
  }
}