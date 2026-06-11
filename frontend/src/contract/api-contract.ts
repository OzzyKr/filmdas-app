// AUTO-GENERATED — do not edit by hand.
// Source: backend/src/contract. Regenerate with `npm run contract:gen` (backend/).

export interface PublicUser {
  id: string;
  email: string;
  emailVerified: boolean;
  name: string;
  city: string | null;
  bio: string | null;
  hasPP: boolean;
  energy: number;
  createdAt: string;
  updatedAt: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface SignupRequest {
  email: string;
  password: string;
  name: string;
}

export interface LoginResponse {
  user: PublicUser;
  token: string;
}

export interface SignupResponse {
  user: PublicUser;
}

export interface ValidationError {
  message: string;
  errors: { path: (string | number)[]; message: string }[];
}

export interface MessageError {
  message: string;
}
