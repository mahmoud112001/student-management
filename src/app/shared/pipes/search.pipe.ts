import { Pipe, PipeTransform } from '@angular/core';
import { Student } from '../../core/models/student.model';

/**
 * SearchPipe — filters a student array by name query.
 * Usage: students | search : queryString
 */
@Pipe({ name: 'search' })
export class SearchPipe implements PipeTransform {
  transform(students: Student[] | null, query: string): Student[] {
    if (!students) return [];
    if (!query.trim()) return students;

    const q = query.toLowerCase();
    return students.filter(s =>
      `${s.firstName} ${s.lastName}`.toLowerCase().includes(q) ||
      s.email.toLowerCase().includes(q) ||
      s.department.toLowerCase().includes(q)
    );
  }
}
