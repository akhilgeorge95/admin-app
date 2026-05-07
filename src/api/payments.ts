import { useQuery } from '@tanstack/react-query';
import { z } from 'zod';
import { request } from './client';

export const PaymentRecordSchema = z.object({
  id: z.string(),
  tenantId: z.string(),
  tenantName: z.string(),
  amount: z.string(),
  dueDate: z.string(),
  paidDate: z.string().nullable(),
  status: z.enum(['Paid', 'Pending', 'Overdue', 'Partial']),
  type: z.enum(['Rent', 'Deposit', 'Maintenance Fee', 'Late Fee']),
  month: z.string(),
});
export const PaymentsSchema = z.array(PaymentRecordSchema);
export type PaymentRecord = z.infer<typeof PaymentRecordSchema>;

export const paymentsKeys = { all: ['payments'] as const };

export function usePayments(options: { enabled?: boolean } = {}) {
  return useQuery({
    queryKey: paymentsKeys.all,
    queryFn: ({ signal }) => request('/payments', { schema: PaymentsSchema, signal }),
    enabled: options.enabled ?? true,
  });
}
