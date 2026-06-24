import { Injectable } from '@angular/core';
import { CanDeactivate } from '@angular/router';
import { CourseFormComponent } from '../../features/courses/pages/course-form/course-form.component';

@Injectable({
  providedIn: 'root'
})
export class UnsavedChangesGuard implements CanDeactivate<CourseFormComponent> {
  canDeactivate(component: CourseFormComponent): boolean {
    if (component.courseForm.dirty && !component.isSubmitting) {
      return confirm('You have unsaved changes. Do you really want to leave?');
    }
    return true;
  }
}