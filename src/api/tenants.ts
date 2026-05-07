import { useQuery } from '@tanstack/react-query';
import { z } from 'zod';
import { request } from './client';

export const TenantSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string(),
  phone: z.string(),
  avatar: z.string(),
  unit: z.string(),
  property: z.string(),
  leaseStart: z.string(),
  leaseEnd: z.string(),
  monthlyRent: z.string(),
  status: z.enum(['Current', 'Late', 'Delinquent', 'Vacating']),
  paymentHistory: z.number(),
  openRequests: z.number(),
  moveInDate: z.string(),
  balance: z.string(),
  balancePositive: z.boolean(),
  emergencyContact: z.string(),
  emergencyPhone: z.string(),
  notes: z.string(),
});
export const TenantsSchema = z.array(TenantSchema);
export type Tenant = z.infer<typeof TenantSchema>;

export const tenantsKeys = { all: ['tenants'] as const };

export function useTenants(options: { enabled?: boolean } = {}) {
  return useQuery({
    queryKey: tenantsKeys.all,
    queryFn: ({ signal }) => request('/tenants', { schema: TenantsSchema, signal }),
    enabled: options.enabled ?? true,
  });
}
