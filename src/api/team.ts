import { useQuery } from '@tanstack/react-query';
import { z } from 'zod';
import { request } from './client';

export const TeamMemberSchema = z.object({
  id: z.string(),
  name: z.string(),
  role: z.string(),
  email: z.string(),
  phone: z.string(),
  avatar: z.string(),
  department: z.string(),
  status: z.enum(['On Duty', 'Off Duty', 'On Leave']),
  assignedTasks: z.number(),
  completedTasks: z.number(),
  rating: z.number(),
  joinDate: z.string(),
  specialty: z.string(),
});
export const TeamSchema = z.array(TeamMemberSchema);
export type TeamMember = z.infer<typeof TeamMemberSchema>;

export const teamKeys = { all: ['team'] as const };

export function useTeam(options: { enabled?: boolean } = {}) {
  return useQuery({
    queryKey: teamKeys.all,
    queryFn: ({ signal }) => request('/team', { schema: TeamSchema, signal }),
    enabled: options.enabled ?? true,
  });
}
