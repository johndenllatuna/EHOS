export interface UserProfile {
  id: string;
  name: string;
  initials: string;
  email: string;
  role: string;
  department: string;
  phone: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface PasswordResetRequest {
  email: string;
}

export interface PasswordResetConfirm {
  email: string;
  code: string;
  newPassword: string;
}
