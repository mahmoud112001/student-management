import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { map, delay, tap } from 'rxjs/operators';
import {
  Student, StudentFormData, Department,
  AcademicYear, StudentStatus, DashboardStats
} from '../models/student.model';

@Injectable({ providedIn: 'root' })
export class StudentService {

  // ── Private BehaviorSubject = the single source of truth ─────────────────
  private readonly _students$ = new BehaviorSubject<Student[]>(INITIAL_STUDENTS);
  private readonly _loading$  = new BehaviorSubject<boolean>(false);

  // ── Public Observables (components subscribe via async pipe) ──────────────
  /** Emit the current list of all students */
  readonly students$: Observable<Student[]> = this._students$.asObservable();

  /** Emit true while an async operation is running */
  readonly loading$:  Observable<boolean>   = this._loading$.asObservable();

  // ── Computed Stats ────────────────────────────────────────────────────────
  readonly stats$: Observable<DashboardStats> = this._students$.pipe(
    map(students => this.computeStats(students))
  );

  // ── Read Operations ───────────────────────────────────────────────────────

  /** Return all students (simulating network delay) */
  getAll(): Observable<Student[]> {
    this._loading$.next(true);
    return this._students$.pipe(
      delay(400),
      tap(() => this._loading$.next(false))
    );
  }

  /** Return a single student by ID */
  getById(id: string): Observable<Student | undefined> {
    this._loading$.next(true);
    return of(this._students$.value.find(s => s.id === id)).pipe(
      delay(300),
      tap(() => this._loading$.next(false))
    );
  }

  // ── Write Operations ──────────────────────────────────────────────────────

  /** Create a new student and push to state */
  create(formData: StudentFormData): Observable<Student> {
    this._loading$.next(true);
    const newStudent: Student = {
      ...this.mapFormToStudent(formData),
      id:             this.generateId(),
      enrollmentDate: new Date().toISOString().split('T')[0],
      avatar:         this.generateAvatar(formData.firstName, formData.lastName),
    };

    return of(newStudent).pipe(
      delay(500),
      tap(s => {
        this._students$.next([...this._students$.value, s]);
        this._loading$.next(false);
      })
    );
  }

  /** Update an existing student in state */
  update(id: string, formData: StudentFormData): Observable<Student> {
    this._loading$.next(true);
    const existing = this._students$.value.find(s => s.id === id)!;
    const updated: Student = {
      ...existing,
      ...this.mapFormToStudent(formData),
      id,
    };

    return of(updated).pipe(
      delay(500),
      tap(s => {
        const list = this._students$.value.map(st => st.id === id ? s : st);
        this._students$.next(list);
        this._loading$.next(false);
      })
    );
  }

  /** Delete a student from state */
  delete(id: string): Observable<void> {
    this._loading$.next(true);
    return of(undefined).pipe(
      delay(400),
      tap(() => {
        this._students$.next(this._students$.value.filter(s => s.id !== id));
        this._loading$.next(false);
      })
    );
  }

  // ── Search / Filter ───────────────────────────────────────────────────────

  /** Filter students by name and/or department */
  search(query: string, department: string): Observable<Student[]> {
    return this._students$.pipe(
      map(students =>
        students.filter(s => {
          const nameMatch = !query ||
            `${s.firstName} ${s.lastName}`.toLowerCase().includes(query.toLowerCase());
          const deptMatch = !department || s.department === department;
          return nameMatch && deptMatch;
        })
      )
    );
  }

  // ── Helpers ───────────────────────────────────────────────────────────────

  private mapFormToStudent(f: StudentFormData): Omit<Student, 'id' | 'enrollmentDate' | 'avatar'> {
    return {
      firstName:  f.firstName,
      lastName:   f.lastName,
      email:      f.email,
      department: f.department,
      gpa:        Number(f.gpa),
      year:       f.year,
      phone:      f.phone,
      status:     f.status,
      skills:     f.skills.split(',').map(s => s.trim()).filter(Boolean),
    };
  }

  private computeStats(students: Student[]): DashboardStats {
    const total     = students.length;
    const active    = students.filter(s => s.status === 'Active').length;
    const graduated = students.filter(s => s.status === 'Graduated').length;
    const avgGpa    = total
      ? +(students.reduce((sum, s) => sum + s.gpa, 0) / total).toFixed(2)
      : 0;

    const departments = {} as Record<Department, number>;
    students.forEach(s => {
      departments[s.department] = (departments[s.department] || 0) + 1;
    });

    return { total, active, graduated, avgGpa, departments };
  }

  private generateId(): string {
    return `STU-${Date.now()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
  }

  private generateAvatar(first: string, last: string): string {
    return `${first[0] ?? '?'}${last[0] ?? '?'}`.toUpperCase();
  }
}

// ── Seed Data ─────────────────────────────────────────────────────────────────
const INITIAL_STUDENTS: Student[] = [
  {
    id: 'STU-001', firstName: 'Ahmed',    lastName: 'Hassan',
    email: 'ahmed.hassan@aast.edu', department: 'Computer Engineering',
    gpa: 3.8, year: 'Senior', phone: '+20 010 1234 5678',
    avatar: 'AH', enrollmentDate: '2021-09-15', status: 'Active',
    skills: ['Angular', 'TypeScript', 'Node.js', 'MongoDB'],
  },
  {
    id: 'STU-002', firstName: 'Nour',     lastName: 'Ibrahim',
    email: 'nour.ibrahim@aast.edu', department: 'Data Science',
    gpa: 3.6, year: 'Junior', phone: '+20 011 9876 5432',
    avatar: 'NI', enrollmentDate: '2022-09-10', status: 'Active',
    skills: ['Python', 'Pandas', 'TensorFlow', 'SQL'],
  },
  {
    id: 'STU-003', firstName: 'Karim',    lastName: 'Mostafa',
    email: 'karim.mostafa@aast.edu', department: 'Artificial Intelligence',
    gpa: 3.9, year: 'Senior', phone: '+20 012 5555 4444',
    avatar: 'KM', enrollmentDate: '2021-09-12', status: 'Active',
    skills: ['PyTorch', 'OpenAI API', 'React', 'FastAPI'],
  },
  {
    id: 'STU-004', firstName: 'Sara',     lastName: 'Youssef',
    email: 'sara.youssef@aast.edu', department: 'Cybersecurity',
    gpa: 3.4, year: 'Sophomore', phone: '+20 015 3333 2222',
    avatar: 'SY', enrollmentDate: '2023-09-05', status: 'Active',
    skills: ['Ethical Hacking', 'Wireshark', 'Linux', 'Python'],
  },
  {
    id: 'STU-005', firstName: 'Omar',     lastName: 'Farouk',
    email: 'omar.farouk@aast.edu', department: 'Software Engineering',
    gpa: 3.2, year: 'Freshman', phone: '+20 016 7777 8888',
    avatar: 'OF', enrollmentDate: '2024-09-01', status: 'Active',
    skills: ['Java', 'Spring Boot', 'React', 'PostgreSQL'],
  },
  {
    id: 'STU-006', firstName: 'Layla',    lastName: 'Adel',
    email: 'layla.adel@aast.edu', department: 'Networks & Communications',
    gpa: 3.7, year: 'Junior', phone: '+20 017 1111 9999',
    avatar: 'LA', enrollmentDate: '2022-09-08', status: 'Active',
    skills: ['Cisco', 'CCNA', 'Python', 'Network Security'],
  },
  {
    id: 'STU-007', firstName: 'Mahmoud',  lastName: 'Awad',
    email: 'mahmoud.awad@aast.edu', department: 'Computer Engineering',
    gpa: 3.247, year: 'Senior', phone: '+20 012 8053 2281',
    avatar: 'MA', enrollmentDate: '2019-09-15', status: 'Graduated',
    skills: ['Angular', 'React', 'Node.js', 'MongoDB', 'TypeScript', 'OpenAI API'],
  },
  {
    id: 'STU-008', firstName: 'Hana',     lastName: 'Tamer',
    email: 'hana.tamer@aast.edu', department: 'Data Science',
    gpa: 2.9, year: 'Sophomore', phone: '+20 011 4444 6666',
    avatar: 'HT', enrollmentDate: '2023-09-03', status: 'On Leave',
    skills: ['R', 'SPSS', 'Excel', 'Tableau'],
  },
];
