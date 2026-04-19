import { NgModule }            from '@angular/core';
import { CommonModule }         from '@angular/common';
import { RouterModule }         from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { SearchPipe }           from './pipes/search.pipe';
import { SpinnerComponent }     from './components/spinner/spinner.component';
import { EmptyStateComponent }  from './components/empty-state/empty-state.component';

const SHARED = [
  SearchPipe,
  SpinnerComponent,
  EmptyStateComponent,
];

@NgModule({
  declarations: SHARED,
  imports:      [CommonModule, RouterModule, FormsModule, ReactiveFormsModule],
  exports:      [
    ...SHARED,
    CommonModule,
    RouterModule,
    FormsModule,
    ReactiveFormsModule,
  ],
})
export class SharedModule {}
