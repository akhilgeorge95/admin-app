// Action 09 — magicpath-react-fixer
// DEFAULT_ADMIN replaces the previously inline `displayName: 'Sarah Jenkins'`
// constant inside AdminDashboard's AppContext value. Action 10 (auth) will
// source the same fields from the authenticated session instead.

export interface AdminProfile {
  name: string;
  email: string;
  role: string;
  avatar?: string;
}

export const DEFAULT_ADMIN: AdminProfile = {
  name: 'Sarah Jenkins',
  email: 'admin@admin.com',
  role: 'Property Administrator',
};
