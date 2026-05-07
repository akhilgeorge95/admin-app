import { useCallback, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { TOKEN_STORAGE_KEY } from '../data/auth';
import { loginRequest, logoutRequest } from '../api/auth';
import { ApiError } from '../api/client';
import { meKeys } from '../api/me';
import { AuthContext, type AuthContextValue } from './AuthContext';

export function AuthProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();
  const [token, setToken] = useState<string | null>(() => {
    try {
      return localStorage.getItem(TOKEN_STORAGE_KEY);
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      if (token) localStorage.setItem(TOKEN_STORAGE_KEY, token);
      else localStorage.removeItem(TOKEN_STORAGE_KEY);
    } catch {
      // localStorage unavailable
    }
  }, [token]);

  const login = useCallback(
    async (email: string, password: string): Promise<boolean> => {
      try {
        const { token: nextToken, user } = await loginRequest(email, password);
        setToken(nextToken);
        // Seed the /me cache so the first authed render skips the spinner.
        queryClient.setQueryData(meKeys.all, user);
        return true;
      } catch (err) {
        if (err instanceof ApiError && err.status === 401) return false;
        throw err;
      }
    },
    [queryClient]
  );

  const logout = useCallback(() => {
    // Fire-and-forget — server-side logout is informational.
    logoutRequest().catch(() => {
      /* ignore */
    });
    setToken(null);
    queryClient.clear();
  }, [queryClient]);

  const value = useMemo<AuthContextValue>(
    () => ({ token, isAuthenticated: !!token, login, logout }),
    [token, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
