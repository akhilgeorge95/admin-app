import '@testing-library/jest-dom/vitest';
import { vi } from 'vitest';

if (!window.matchMedia) {
  window.matchMedia = (query: string) =>
    ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }) as MediaQueryList;
}

// Stub fetch so the TanStack Query layer (action 11) doesn't try to hit a
// real network from jsdom. Returns minimal-valid fixtures shaped to the
// zod schemas in src/api/<resource>.ts. Each test that needs more specific
// data can override fetch in its own beforeEach.

const FIXTURES: Record<string, unknown> = {
  '/auth/me': {
    id: 'admin-1',
    name: 'Sarah Jenkins',
    email: 'admin@admin.com',
    role: 'Property Administrator',
    avatar: null,
  },
  '/notifications': [],
  '/tenants': [],
  '/leases': [],
  '/payments': [],
  '/team': [],
  '/maintenance': [],
  '/property': [],
  '/guidelines': [],
};

function buildResponse(status: number, body: unknown): Response {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: async () => body,
    text: async () => JSON.stringify(body),
  } as unknown as Response;
}

vi.stubGlobal(
  'fetch',
  vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
    const urlStr = typeof input === 'string' ? input : input.toString();
    const url = new URL(urlStr, 'http://localhost');
    const path = url.pathname;
    const method = init?.method ?? 'GET';

    if (path === '/auth/login' && method === 'POST') {
      const body = init?.body ? JSON.parse(init.body as string) : {};
      if (body.email === 'admin@admin.com' && body.password === 'admin') {
        return buildResponse(200, { token: 'demo-admin-token', user: FIXTURES['/auth/me'] });
      }
      return buildResponse(401, { error: 'Invalid credentials' });
    }
    if (path === '/auth/logout') return buildResponse(204, null);

    if (path in FIXTURES) return buildResponse(200, FIXTURES[path]);
    return buildResponse(404, { error: `No fixture for ${path}` });
  })
);
