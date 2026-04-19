import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  template: `
    <footer class="border-t border-surface-800/50 mt-20 py-8">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row
                  items-center justify-between gap-4 text-sm text-slate-500">

        <!-- Left: brand -->
        <div class="flex items-center gap-2 font-display">
          <div class="w-5 h-5 rounded bg-primary-600/80 flex items-center justify-center text-white text-xs">S</div>
          <span>StudentHub</span>
          <span class="text-surface-700">—</span>
          <span>Angular 16 + Tailwind CSS</span>
        </div>

        <!-- Right: credits -->
        <div class="flex items-center gap-1.5">
          <span>Built by</span>
          <a href="https://github.com/mahmoud112001" target="_blank" rel="noopener"
             class="text-primary-400 hover:text-primary-300 transition-colors font-medium">
            Mahmoud Awad
          </a>
          <span>· ITI MEARN Track '26</span>
        </div>
      </div>
    </footer>
  `,
})
export class FooterComponent {}
