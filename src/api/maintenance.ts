import { useQuery } from '@tanstack/react-query';
import { z } from 'zod';
import { request } from './client';

export const MaintenanceRequestSchema = z.object({
  id: z.string(),
  title: z.string(),
  category: z.enum(['Electrical', 'Plumbing', 'General', 'HVAC', 'Security']),
  priority: z.enum(['High', 'Medium', 'Low']),
  status: z.enum(['Open', 'In Progress', 'Resolved', 'Escalated']),
  tenant: z.string(),
  unit: z.string(),
  property: z.string(),
  assignedTo: z.string(),
  submittedDate: z.string(),
  dueDate: z.string(),
  description: z.string(),
});
export const MaintenanceSchema = z.array(MaintenanceRequestSchema);
export type MaintenanceRequest = z.infer<typeof MaintenanceRequestSchema>;

export const maintenanceKeys = { all: ['maintenance'] as const };

export function useMaintenance() {
  return useQuery({
    queryKey: maintenanceKeys.all,
    queryFn: ({ signal }) => request('/maintenance', { schema: MaintenanceSchema, signal }),
  });
}
