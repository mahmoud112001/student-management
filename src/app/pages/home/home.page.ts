import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Student, DashboardStats } from '../../core/models/student.model';
import { StudentService } from '../../core/services/student.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
})
export class HomePage implements OnInit {
  stats$:   Observable<DashboardStats> = new Observable();
  recent$:  Observable<Student[]>      = new Observable();
  loading$: Observable<boolean>        = new Observable();

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.loading$ = this.studentService.loading$;
    this.stats$   = this.studentService.stats$;
    this.recent$  = this.studentService.students$.pipe(
      map(students => students.filter(s => s.status === 'Active').slice(-4).reverse())
    );
  }

  gpaColor(gpa: number): string {
    if (gpa >= 3.7) return 'text-emerald-400';
    if (gpa >= 3.0) return 'text-yellow-400';
    return 'text-orange-400';
  }

  avatarBg(first: string, last: string): string {
    const colors = ['#059669','#0891b2','#7c3aed','#db2777','#ea580c','#d97706'];
    return colors[(first.charCodeAt(0) + last.charCodeAt(0)) % colors.length];
  }

  topDepts(depts: Record<string, number>): { name: string; count: number; pct: number }[] {
    const total = Object.values(depts).reduce((a, b) => a + b, 0) || 1;
    return Object.entries(depts)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 4)
      .map(([name, count]) => ({ name, count, pct: Math.round((count / total) * 100) }));
  }
}
