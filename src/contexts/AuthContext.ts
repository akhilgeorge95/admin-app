import { createContext, useContext } from 'react';

// Pure .ts (no JSX) so react-refresh stays happy. The provider component
// lives in AuthProvider.tsx.

export interface AuthContextValue {
  token: string | null;
  isAuthenticated: boolean;
  /** Returns true on success, false on invalid credentials. */
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextValue | null>(null);

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within <AuthProvider>');
  }
  return ctx;
}
