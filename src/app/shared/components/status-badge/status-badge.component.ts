import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CourseStatus } from '../../../core/enums/course-status.enum';

@Component({
  selector: 'app-status-badge',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './status-badge.component.html',
  styleUrls: ['./status-badge.component.scss']
})
export class StatusBadgeComponent {
  @Input() status!: CourseStatus;

  get statusClass(): string {
    const classes: Record<CourseStatus, string> = {
      [CourseStatus.ACTIVE]: 'badge-active',
      [CourseStatus.UPCOMING]: 'badge-upcoming',
      [CourseStatus.COMPLETED]: 'badge-completed',
      [CourseStatus.CANCELLED]: 'badge-cancelled'
    };
    return classes[this.status] || 'badge-default';
  }

  get statusIcon(): string {
    const icons: Record<CourseStatus, string> = {
      [CourseStatus.ACTIVE]: 'bi-play-circle-fill',
      [CourseStatus.UPCOMING]: 'bi-calendar-event',
      [CourseStatus.COMPLETED]: 'bi-check-circle-fill',
      [CourseStatus.CANCELLED]: 'bi-x-circle-fill'
    };
    return icons[this.status] || 'bi-circle';
  }
}