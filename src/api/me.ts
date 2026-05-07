import { useQuery } from '@tanstack/react-query';
import { z } from 'zod';
import { request } from './client';

export const AdminProfileSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string(),
  role: z.string(),
  avatar: z.string().nullable().optional(),
});
export type AdminProfile = z.infer<typeof AdminProfileSchema>;

export const meKeys = { all: ['me'] as const };

export function useMe() {
  return useQuery({
    queryKey: meKeys.all,
    queryFn: ({ signal }) => request('/auth/me', { schema: AdminProfileSchema, signal }),
  });
}
