
export enum UserRole {
  SUPER_ADMIN = 'SUPER_ADMIN',
  SCHOOL_ADMIN = 'SCHOOL_ADMIN',
  HEADMASTER = 'HEADMASTER',
  TEACHER = 'TEACHER',
  STUDENT = 'STUDENT',
  PARENT = 'PARENT',
  FINANCE = 'FINANCE'
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  school_id: string;
  avatar?: string;
}

export interface School {
  id: string;
  name: string;
  code: string;
  address: string;
  status: 'active' | 'suspended';
  created_at: string;
}

export interface Stats {
  totalStudents: number;
  totalTeachers: number;
  totalRevenue: number;
  activeExams: number;
}
