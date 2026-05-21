export interface User {
  id?: number;
  name: string;
  email: string;
  role: 'STUDENT' | 'ADMIN';
  contactNumber?: string;
  address?: string;
}

export interface Course {
  id: number;
  name: string;
  category: string;
  description: string;
  capacity: number;
  enrolledCount: number;
  full: boolean;
}

export interface Registration {
  id: number;
  studentId: number;
  courseId: number;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  appliedDate: string;
  courseName?: string;
  courseCategory?: string;
}

export interface AuthResponse {
  token: string;
  name: string;
  email: string;
  role: 'STUDENT' | 'ADMIN';
}

export interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string, contactNumber: string, address: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}
