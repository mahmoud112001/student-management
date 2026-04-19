import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { Student } from '../../../../core/models/student.model';
import { StudentService } from '../../../../core/services/student.service';

@Component({
  selector: 'app-student-detail',
  templateUrl: './student-detail.page.html',
})
export class StudentDetailPage implements OnInit {
  student$!: Observable<Student | undefined>;
  loading$!: Observable<boolean>;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private studentService: StudentService,
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id') ?? '';
    this.loading$  = this.studentService.loading$;
    this.student$  = this.studentService.getById(id);
  }

  goBack(): void {
    this.router.navigate(['/students']);
  }

  get gpaPercent(): (gpa: number) => number {
    return (gpa: number) => Math.round((gpa / 4) * 100);
  }

  gpaColor(gpa: number): string {
    if (gpa >= 3.7) return '#10b981';
    if (gpa >= 3.0) return '#eab308';
    return '#f97316';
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

  avatarBg(first: string, last: string): string {
    const colors = ['#059669','#0891b2','#7c3aed','#db2777','#ea580c','#d97706'];
    const i = (first.charCodeAt(0) + last.charCodeAt(0)) % colors.length;
    return colors[i];
  }
}
