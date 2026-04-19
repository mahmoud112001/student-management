import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Student } from '../../../../core/models/student.model';

@Component({
  selector: 'app-student-card',
  templateUrl: './student-card.component.html',
})
export class StudentCardComponent {
  // @Input — receives data from parent (StudentsListPage)
  @Input() student!: Student;

  // @Output — emits events back to parent
  @Output() deleteRequested = new EventEmitter<string>();

  onDelete(event: MouseEvent): void {
    event.stopPropagation(); // prevent card click / navigation
    this.deleteRequested.emit(this.student.id);
  }

  /** Map GPA to a Tailwind color class */
  get gpaColor(): string {
    if (this.student.gpa >= 3.7) return 'text-emerald-400';
    if (this.student.gpa >= 3.0) return 'text-yellow-400';
    if (this.student.gpa >= 2.0) return 'text-orange-400';
    return 'text-red-400';
  }

  /** Map status to badge classes */
  get statusClass(): string {
    const map: Record<string, string> = {
      'Active':    'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30',
      'Inactive':  'bg-slate-500/15  text-slate-400  border border-slate-500/30',
      'Graduated': 'bg-blue-500/15   text-blue-400   border border-blue-500/30',
      'On Leave':  'bg-amber-500/15  text-amber-400  border border-amber-500/30',
    };
    return map[this.student.status] ?? map['Inactive'];
  }

  /** Deterministic avatar background based on initials */
  get avatarStyle(): string {
    const colors = [
      '#059669','#0891b2','#7c3aed','#db2777','#ea580c','#d97706'
    ];
    const index = (this.student.firstName.charCodeAt(0) + this.student.lastName.charCodeAt(0)) % colors.length;
    return `background-color: ${colors[index]}`;
  }
}
