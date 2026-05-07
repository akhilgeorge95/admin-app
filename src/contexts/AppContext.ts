import { createContext, useContext } from 'react';

// Pure .ts (no JSX) so react-refresh stays happy. The provider is
// instantiated inline in the layout (<AppContext.Provider value={...}>).

export interface AppContextValue {
  // Theme
  isDark: boolean;
  setIsDark: (next: boolean) => void;
  /**
   * Theme palette. Shape mirrors LIGHT / DARK in AdminDashboard but kept as
   * Record<string, string> so this file stays decoupled from the monolith.
   */
  C: Record<string, string>;

  // Signed-in admin display name (read in the chrome and modals; mutated
  // elsewhere later in action 09).
  displayName: string;

  // Modal control (modal id is widened to string so we don't have to import
  // the monolith's union type from the context file).
  openModal: (modal: string | null) => void;
  closeModal: () => void;
}

export const AppContext = createContext<AppContextValue | null>(null);

export function useAppContext(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useAppContext must be used within <AppContext.Provider>');
  }
  return ctx;
}
