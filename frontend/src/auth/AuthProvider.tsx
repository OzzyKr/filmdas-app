import {
  createContext,
  type ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';

import { setAuthToken, setUnauthorizedHandler } from '@/api/client';
import { ApiError } from '@/api/errors';
import type { PublicUser, SignupRequest } from '@/contract/api-contract';
import { authService } from '@/services/authService';

import { tokenStore } from './tokenStore';

export type AuthStatus = 'loading' | 'authenticated' | 'unauthenticated';

export type AuthContextValue = {
  user: PublicUser | null;
  status: AuthStatus;
  login: (email: string, password: string) => Promise<void>;
  signup: (input: SignupRequest) => Promise<void>;
  logout: () => Promise<void>;
  refresh: () => Promise<void>;
};

export const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<PublicUser | null>(null);
  const [status, setStatus] = useState<AuthStatus>('loading');

  // Single owner of the token-clear path: any 401 from an authed request
  // funnels here via the api client's unauthorized handler.
  const clearSession = useCallback(async () => {
    await tokenStore.clear();
    setAuthToken(null);
    setUser(null);
    setStatus('unauthenticated');
  }, []);

  useEffect(() => {
    setUnauthorizedHandler(() => {
      void clearSession();
    });
    return () => setUnauthorizedHandler(null);
  }, [clearSession]);

  // Launch: restore a stored token and validate it against /auth/me.
  useEffect(() => {
    (async () => {
      const token = await tokenStore.get();
      if (!token) {
        setStatus('unauthenticated');
        return;
      }
      setAuthToken(token);
      try {
        const me = await authService.me();
        setUser(me);
        setStatus('authenticated');
      } catch (err) {
        // only a real 401 invalidates the token; offline keeps it for next launch
        if (err instanceof ApiError && err.status === 401) {
          await clearSession();
        } else {
          setStatus('unauthenticated');
        }
      }
    })();
  }, [clearSession]);

  const login = useCallback(async (email: string, password: string) => {
    const { user: u, token } = await authService.login({ email, password });
    await tokenStore.set(token);
    setAuthToken(token);
    setUser(u);
    setStatus('authenticated');
  }, []);

  // Signup does not return a token — the user must log in afterwards.
  const signup = useCallback(async (input: SignupRequest) => {
    await authService.signup(input);
  }, []);

  const logout = useCallback(async () => {
    try {
      await authService.logout();
    } catch {
      // Best effort — clear the local session regardless.
    }
    await clearSession();
  }, [clearSession]);

  const refresh = useCallback(async () => {
    try {
      setUser(await authService.me());
    } catch {
      // A 401 is handled by the unauthorized handler.
    }
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({ user, status, login, signup, logout, refresh }),
    [user, status, login, signup, logout, refresh],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
