import type { AdminNotification } from '../types/admin';

export const ADMIN_NOTIFICATIONS: AdminNotification[] = [
  {
    id: 'an-1',
    title: 'Escalated: HVAC Failure',
    description: 'Unit 402 HVAC request is past due. Tenant satisfaction at risk.',
    time: '5m ago',
    type: 'alert',
    read: false,
  },
  {
    id: 'an-2',
    title: 'Rent Overdue — Raj Kapoor',
    description: 'Suite 5C — 2 months outstanding. AED 10,400 balance due.',
    time: '1h ago',
    type: 'payment',
    read: false,
  },
  {
    id: 'an-3',
    title: 'Lease Expiring — Sarah Jenkins',
    description: 'Unit 402 lease expires Dec 31. Renewal offer sent.',
    time: '3h ago',
    type: 'tenant',
    read: false,
  },
  {
    id: 'an-4',
    title: 'New Maintenance Request',
    description: 'Tom Bradley submitted a WiFi router issue at Unit 6A.',
    time: '6h ago',
    type: 'maintenance',
    read: true,
  },
  {
    id: 'an-5',
    title: 'Move-Out Notice Received',
    description: 'Elena Vasquez — Unit 210 — vacating Jan 31, 2024.',
    time: 'Yesterday',
    type: 'tenant',
    read: true,
  },
];
