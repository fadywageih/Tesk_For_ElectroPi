import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MainLayoutComponent } from './layout/components/main-layout/main-layout.component';
import { ToastNotificationComponent, LoadingSpinnerComponent } from './shared';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    MainLayoutComponent,
    ToastNotificationComponent,
    LoadingSpinnerComponent
  ],
  template: `
    <app-main-layout>
      <router-outlet></router-outlet>
    </app-main-layout>
    <app-toast-notification></app-toast-notification>
    <app-loading-spinner></app-loading-spinner>
  `
})
export class App {}