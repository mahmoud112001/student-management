import { Component, OnInit } from '@angular/core';
import { Observable, combineLatest } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { FormControl } from '@angular/forms';
import { Student, Department } from '../../../../core/models/student.model';
import { StudentService } from '../../../../core/services/student.service';

type ViewMode = 'grid' | 'table';

@Component({
  selector: 'app-students-list',
  templateUrl: './students-list.page.html',
})
export class StudentsListPage implements OnInit {
  students$!: Observable<Student[]>;
  filtered$!: Observable<Student[]>;
  loading$!:  Observable<boolean>;

  searchCtrl = new FormControl('');
  deptCtrl   = new FormControl('');
  viewMode: ViewMode = 'grid';
  confirmDeleteId: string | null = null;

  readonly departments: Department[] = [
    'Computer Engineering', 'Software Engineering', 'Data Science',
    'Cybersecurity', 'Artificial Intelligence', 'Networks & Communications',
  ];

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.loading$  = this.studentService.loading$;
    this.students$ = this.studentService.students$;
    this.filtered$ = combineLatest([
      this.students$,
      this.searchCtrl.valueChanges.pipe(startWith('')),
      this.deptCtrl.valueChanges.pipe(startWith('')),
    ]).pipe(
      map(([students, query, dept]) =>
        students.filter(s => {
          const q = (query ?? '').toLowerCase();
          const nameMatch = !q ||
            `${s.firstName} ${s.lastName}`.toLowerCase().includes(q) ||
            s.email.toLowerCase().includes(q);
          const deptMatch = !dept || s.department === dept;
          return nameMatch && deptMatch;
        })
      )
    );
  }

  toggleView(): void { this.viewMode = this.viewMode === 'grid' ? 'table' : 'grid'; }
  clearFilters(): void { this.searchCtrl.reset(''); this.deptCtrl.reset(''); }
  requestDelete(id: string): void { this.confirmDeleteId = id; }
  cancelDelete(): void { this.confirmDeleteId = null; }
  confirmDelete(): void {
    if (!this.confirmDeleteId) return;
    this.studentService.delete(this.confirmDeleteId).subscribe();
    this.confirmDeleteId = null;
  }
  getStudentName(id: string, students: Student[]): string {
    const s = students.find(st => st.id === id);
    return s ? `${s.firstName} ${s.lastName}` : '';
  }
  trackById(_index: number, s: Student): string { return s.id; }
  avatarBg(first: string, last: string): string {
    const colors = ['#059669','#0891b2','#7c3aed','#db2777','#ea580c','#d97706'];
    return colors[(first.charCodeAt(0) + last.charCodeAt(0)) % colors.length];
  }
  get hasFilters(): boolean { return !!(this.searchCtrl.value || this.deptCtrl.value); }
  gpaColor(gpa: number): string {
    if (gpa >= 3.7) return 'text-emerald-400';
    if (gpa >= 3.0) return 'text-yellow-400';
    return 'text-orange-400';
  }
  statusClass(status: string): string {
    const map: Record<string, string> = {
      'Active':    'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30',
      'Inactive':  'bg-slate-500/15  text-slate-400  border border-slate-500/30',
      'Graduated': 'bg-blue-500/15   text-blue-400   border border-blue-500/30',
      'On Leave':  'bg-amber-500/15  text-amber-400  border border-amber-500/30',
    };
    return map[status] ?? map['Inactive'];
  }
}
