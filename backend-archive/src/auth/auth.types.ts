export type UserRole = 'student' | 'admin';

export interface AuthUser {
  id: number;
  fullName: string;
  contact: string;
  specialty: string;
  role: UserRole;
  createdAt: string;
}

export interface UserRow {
  id: number;
  full_name: string;
  contact: string;
  specialty: string;
  password_hash: string;
  role: UserRole;
  created_at: string;
}

export interface RequestWithUser {
  headers: {
    authorization?: string;
    cookie?: string;
    origin?: string;
  };
  method?: string;
  user?: AuthUser;
}
