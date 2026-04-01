export type UserRole = 'admin' | 'empleado' | 'cliente';

export interface User {
  id: number;
  nombre: string;
  rol: UserRole;
  email?: string;
  createdAt?: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface RegisterDto {
  email: string;
  password: string;
  nombre: string;
  rol?: UserRole;
}
