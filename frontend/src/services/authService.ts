import { apiRequest } from '@/api/client';
import type {
  LoginRequest,
  LoginResponse,
  PublicUser,
  SignupRequest,
  SignupResponse,
} from '@/contract/api-contract';

// Auth is always wired to the real backend (no mock variant). Endpoints and
// shapes come from the generated contract in src/contract/api-contract.ts.
export const authService = {
  login(body: LoginRequest): Promise<LoginResponse> {
    return apiRequest<LoginResponse>('/auth/login', {
      method: 'POST',
      body,
      auth: false,
    });
  },

  // Backend returns { user } only — no token, so signup does not log in.
  signup(body: SignupRequest): Promise<SignupResponse> {
    return apiRequest<SignupResponse>('/auth/signup', {
      method: 'POST',
      body,
      auth: false,
    });
  },

  logout(): Promise<void> {
    return apiRequest<void>('/auth/logout', { method: 'POST' });
  },

  me(): Promise<PublicUser> {
    return apiRequest<PublicUser>('/auth/me');
  },
};
