import { useQuery } from '@tanstack/react-query';
import { z } from 'zod';
import { request } from './client';

export const AdminNotificationSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  time: z.string(),
  type: z.enum(['alert', 'payment', 'maintenance', 'team', 'tenant']),
  read: z.boolean(),
});
export const NotificationsSchema = z.array(AdminNotificationSchema);
export type AdminNotification = z.infer<typeof AdminNotificationSchema>;

export const notificationsKeys = { all: ['notifications'] as const };

export function useNotifications(options: { enabled?: boolean } = {}) {
  return useQuery({
    queryKey: notificationsKeys.all,
    queryFn: ({ signal }) => request('/notifications', { schema: NotificationsSchema, signal }),
    enabled: options.enabled ?? true,
  });
}
