import { useCallback, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { DEMO_CREDENTIALS, DEMO_TOKEN, TOKEN_STORAGE_KEY } from '../data/auth';
import { AuthContext, type AuthContextValue } from './AuthContext';

export function AuthProvider({ children }: { children: ReactNode }) {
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

  const login = useCallback(async (email: string, password: string): Promise<boolean> => {
    // Demo: match against hardcoded credentials. Action 11 will replace
    // this with a real POST /auth/login call without changing the
    // AuthContextValue contract.
    if (email === DEMO_CREDENTIALS.email && password === DEMO_CREDENTIALS.password) {
      setToken(DEMO_TOKEN);
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    setToken(null);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({ token, isAuthenticated: !!token, login, logout }),
    [token, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
