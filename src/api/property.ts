import { useQuery } from '@tanstack/react-query';
import { z } from 'zod';
import { request } from './client';

export const PropertyBreakdownItemSchema = z.object({
  id: z.string(),
  name: z.string(),
  units: z.number(),
  occupied: z.number(),
  revenue: z.string(),
  status: z.enum(['Active', 'Inactive']),
});
export const PropertyBreakdownSchema = z.array(PropertyBreakdownItemSchema);
export type PropertyBreakdownItem = z.infer<typeof PropertyBreakdownItemSchema>;

export const propertyKeys = { all: ['property'] as const };

export function useProperty(options: { enabled?: boolean } = {}) {
  return useQuery({
    queryKey: propertyKeys.all,
    queryFn: ({ signal }) => request('/property', { schema: PropertyBreakdownSchema, signal }),
    enabled: options.enabled ?? true,
  });
}
