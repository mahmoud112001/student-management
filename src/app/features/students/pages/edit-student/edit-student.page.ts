import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { Student, StudentFormData } from '../../../../core/models/student.model';
import { StudentService } from '../../../../core/services/student.service';

@Component({
  selector: 'app-edit-student',
  templateUrl: './edit-student.page.html',
})
export class EditStudentPage implements OnInit {
  student$!: Observable<Student | undefined>;
  loading$!: Observable<boolean>;

  private studentId = '';
  readonly isNew: boolean;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private studentService: StudentService,
  ) {
    // Route is /students/new OR /students/:id/edit
    this.isNew = this.route.snapshot.url.some(seg => seg.path === 'new');
  }

  ngOnInit(): void {
    this.loading$ = this.studentService.loading$;

    if (!this.isNew) {
      this.studentId = this.route.snapshot.paramMap.get('id') ?? '';
      this.student$  = this.studentService.getById(this.studentId);
    }
  }

  onSubmit(data: StudentFormData): void {
    const action$ = this.isNew
      ? this.studentService.create(data)
      : this.studentService.update(this.studentId, data);

    action$.subscribe(() => this.router.navigate(['/students']));
  }

  onCancel(): void {
    this.router.navigate([this.isNew ? '/students' : `/students/${this.studentId}`]);
  }
}
