import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-empty-state',
  template: `
    <div class="flex flex-col items-center justify-center py-20 text-center animate-fade-in">
      <!-- Icon circle -->
      <div class="w-20 h-20 rounded-full bg-surface-800 border border-surface-700
                  flex items-center justify-center mb-5 text-4xl">
        {{ icon }}
      </div>

      <!-- Text -->
      <h3 class="font-display text-lg font-medium text-slate-200 mb-2">{{ title }}</h3>
      <p class="text-slate-500 text-sm max-w-xs text-balance">{{ description }}</p>

      <!-- Optional action button -->
      <button
        *ngIf="actionLabel"
        (click)="action.emit()"
        class="btn-primary mt-6">
        {{ actionLabel }}
      </button>
    </div>
  `,
})
export class EmptyStateComponent {
  @Input() icon        = '🔍';
  @Input() title       = 'Nothing here yet';
  @Input() description = 'No records found.';
  @Input() actionLabel = '';
  @Output() action     = new EventEmitter<void>();
}
