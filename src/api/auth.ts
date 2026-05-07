import { z } from 'zod';
import { request } from './client';
import { AdminProfileSchema } from './me';

export const LoginResponseSchema = z.object({
  token: z.string(),
  user: AdminProfileSchema,
});
export type LoginResponse = z.infer<typeof LoginResponseSchema>;

export function loginRequest(email: string, password: string) {
  return request('/auth/login', {
    method: 'POST',
    body: { email, password },
    schema: LoginResponseSchema,
  });
}

export function logoutRequest(): Promise<void> {
  return request<void>('/auth/logout', { method: 'POST' });
}
