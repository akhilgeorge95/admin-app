// Demo-only credentials and token. In a real backend, neither of these
// would live on the client — the server validates credentials and issues
// a short-lived token. Frontend-only demo, so we fake both. Action 11
// will swap the AuthProvider's hardcoded match for a real POST /auth/login.

export const DEMO_CREDENTIALS = {
  email: 'admin@admin.com',
  password: 'admin',
} as const;

export const DEMO_TOKEN = 'demo-admin-token';

export const TOKEN_STORAGE_KEY = 'authToken';
