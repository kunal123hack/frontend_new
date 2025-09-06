export interface User {
  id: string;
  name: string;
  email: string;
  type: 'student' | 'admin';
  phone?: string;
  expectedStipend?: number;
  education?: {
    college: string;
    degree: string;
    branch: string;
    year: string;
  };
  skills?: string[];
  resumeUrl?: string;
  companyName?: string;
}

export interface Internship {
  id: string;
  title: string;
  companyName: string;
  stipend: number;
  duration: string;
  location: string;
  requiredSkills: string[];
  description: string;
  postedBy: string;
  postedAt: Date;
}

export interface Application {
  id: string;
  internshipId: string;
  studentId: string;
  status: 'pending' | 'accepted' | 'rejected';
  appliedAt: Date;
  feedback?: string;
  internship: Internship;
  student: User;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, type: 'student' | 'admin') => Promise<boolean>;
  register: (userData: Partial<User> & { password: string }) => Promise<boolean>;
  logout: () => void;
}