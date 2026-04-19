import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <!-- Fixed navbar -->
    <app-navbar></app-navbar>

    <!-- Main content — padded for navbar height -->
    <main class="pt-16 min-h-screen">
      <router-outlet></router-outlet>
    </main>

    <!-- Footer -->
    <app-footer></app-footer>
  `,
})
export class AppComponent {}
