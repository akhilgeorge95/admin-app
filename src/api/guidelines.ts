import { useQuery } from '@tanstack/react-query';
import { z } from 'zod';
import { request } from './client';

export const GuidelineItemSchema = z.object({
  id: z.string(),
  text: z.string(),
});
export const GuidelineSchema = z.object({
  id: z.string(),
  iconKey: z.string(),
  title: z.string(),
  items: z.array(GuidelineItemSchema),
});
export const GuidelinesSchema = z.array(GuidelineSchema);
export type Guideline = z.infer<typeof GuidelineSchema>;

export const guidelinesKeys = { all: ['guidelines'] as const };

export function useGuidelines(options: { enabled?: boolean } = {}) {
  return useQuery({
    queryKey: guidelinesKeys.all,
    queryFn: ({ signal }) => request('/guidelines', { schema: GuidelinesSchema, signal }),
    enabled: options.enabled ?? true,
  });
}
