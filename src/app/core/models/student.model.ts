// Represents a student entity in the system
export interface Student {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  department: Department;
  gpa: number;          // 0.0 – 4.0
  year: AcademicYear;
  phone?: string;
  avatar?: string;      // initials-based — no image upload needed
  enrollmentDate: string;
  status: StudentStatus;
  skills?: string[];
}

export type Department =
  | 'Computer Engineering'
  | 'Software Engineering'
  | 'Data Science'
  | 'Cybersecurity'
  | 'Artificial Intelligence'
  | 'Networks & Communications';

export type AcademicYear = 'Freshman' | 'Sophomore' | 'Junior' | 'Senior';

export type StudentStatus = 'Active' | 'Inactive' | 'Graduated' | 'On Leave';

// DTO used when creating / editing a student (without system-generated fields)
export interface StudentFormData {
  firstName: string;
  lastName: string;
  email: string;
  department: Department;
  gpa: number;
  year: AcademicYear;
  phone: string;
  status: StudentStatus;
  skills: string;       // comma-separated string from the form
}

// Dashboard statistics snapshot
export interface DashboardStats {
  total: number;
  active: number;
  graduated: number;
  avgGpa: number;
  departments: Record<Department, number>;
}
