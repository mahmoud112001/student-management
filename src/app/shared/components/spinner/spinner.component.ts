import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-spinner',
  template: `
    <div class="flex flex-col items-center justify-center py-16 gap-4" [class]="containerClass">
      <!-- Rotating ring spinner -->
      <div class="relative" [ngStyle]="{'width.px': size, 'height.px': size}">
        <div class="absolute inset-0 rounded-full border-2 border-surface-700"></div>
        <div
          class="absolute inset-0 rounded-full border-2 border-transparent border-t-primary-500 animate-spin"
          style="animation-duration: 0.8s;">
        </div>
        <div
          class="absolute inset-0 rounded-full border-2 border-transparent border-t-teal-400 animate-spin"
          style="animation-duration: 1.2s; animation-direction: reverse; margin: 4px;">
        </div>
      </div>
      <p *ngIf="label" class="text-slate-400 text-sm font-display animate-pulse">{{ label }}</p>
    </div>
  `,
})
export class SpinnerComponent {
  @Input() size  = 48;
  @Input() label = 'Loading...';
  @Input() containerClass = '';
}
