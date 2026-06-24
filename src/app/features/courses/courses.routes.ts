import { Routes } from '@angular/router';
import { AuthGuard } from '../../core/guards/auth.guard';
import { UnsavedChangesGuard } from '../../core/guards/unsaved-changes.guard';

export const COURSES_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/course-list/course-list.component')
      .then(c => c.CourseListComponent),
    canActivate: [AuthGuard]         
  },
  {
    path: 'add',
    loadComponent: () => import('./pages/course-form/course-form.component')
      .then(c => c.CourseFormComponent),
    canActivate: [AuthGuard]
  },
  {
    path: 'edit/:id',
    loadComponent: () => import('./pages/course-form/course-form.component')
      .then(c => c.CourseFormComponent),
    canActivate: [AuthGuard],
    canDeactivate: [UnsavedChangesGuard]  
  },
  {
    path: ':id',
    loadComponent: () => import('./pages/course-details/course-details.component')
      .then(c => c.CourseDetailsComponent),
    canActivate: [AuthGuard]
  }
];