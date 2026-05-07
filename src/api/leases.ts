import { useQuery } from '@tanstack/react-query';
import { z } from 'zod';
import { request } from './client';

export const LeaseAgreementSchema = z.object({
  id: z.string(),
  tenantId: z.string(),
  tenantName: z.string(),
  unit: z.string(),
  property: z.string(),
  startDate: z.string(),
  endDate: z.string(),
  monthlyRent: z.string(),
  securityDeposit: z.string(),
  status: z.enum(['Active', 'Expiring Soon', 'Expired', 'Pending']),
  renewalOffered: z.boolean(),
});
export const LeasesSchema = z.array(LeaseAgreementSchema);
export type LeaseAgreement = z.infer<typeof LeaseAgreementSchema>;

export const leasesKeys = { all: ['leases'] as const };

export function useLeases(options: { enabled?: boolean } = {}) {
  return useQuery({
    queryKey: leasesKeys.all,
    queryFn: ({ signal }) => request('/leases', { schema: LeasesSchema, signal }),
    enabled: options.enabled ?? true,
  });
}
