import { Component, Input, Output, EventEmitter, OnInit, OnChanges } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';
import {
  Student, StudentFormData,
  Department, AcademicYear, StudentStatus
} from '../../../../core/models/student.model';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
})
export class StudentFormComponent implements OnInit, OnChanges {
  // @Input — pre-fill form data when editing
  @Input() student: Student | null = null;
  @Input() loading = false;

  // @Output — emit validated data to parent page
  @Output() formSubmit = new EventEmitter<StudentFormData>();
  @Output() formCancel = new EventEmitter<void>();

  form!: FormGroup;

  readonly departments: Department[] = [
    'Computer Engineering', 'Software Engineering', 'Data Science',
    'Cybersecurity', 'Artificial Intelligence', 'Networks & Communications',
  ];

  readonly years: AcademicYear[]  = ['Freshman', 'Sophomore', 'Junior', 'Senior'];
  readonly statuses: StudentStatus[] = ['Active', 'Inactive', 'Graduated', 'On Leave'];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.buildForm();
  }

  ngOnChanges(): void {
    // Patch values when editing an existing student
    if (this.form && this.student) {
      this.form.patchValue({
        ...this.student,
        skills: this.student.skills?.join(', ') ?? '',
      });
    }
  }

  private buildForm(): void {
    this.form = this.fb.group({
      firstName:  ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      lastName:   ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      email:      ['', [Validators.required, Validators.email]],
      department: ['', Validators.required],
      gpa:        ['', [Validators.required, Validators.min(0), Validators.max(4)]],
      year:       ['', Validators.required],
      phone:      ['', [Validators.pattern(/^\+?[0-9\s\-]{7,15}$/)]],
      status:     ['Active', Validators.required],
      skills:     [''],
    });

    // Pre-fill when editing
    if (this.student) {
      this.form.patchValue({
        ...this.student,
        skills: this.student.skills?.join(', ') ?? '',
      });
    }
  }

  // Convenience getters for template access
  get f(): Record<string, AbstractControl> { return this.form.controls; }

  isInvalid(field: string): boolean {
    const ctrl = this.f[field];
    return ctrl.invalid && (ctrl.dirty || ctrl.touched);
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.formSubmit.emit(this.form.value as StudentFormData);
  }
}
