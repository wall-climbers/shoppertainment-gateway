export type UserRole = 'creator' | 'mcn';

export interface User {
  email: string;
  role: UserRole;
}

