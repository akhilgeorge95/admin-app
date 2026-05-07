import { DollarSign, Gavel, Key, Package } from 'lucide-react';

export const TENANT_GUIDELINES = [
  {
    id: 'tg-1',
    icon: <Key size={15} />,
    title: 'Access & Security',
    items: [
      { id: 'tg-1-1', text: 'Report lost access cards immediately to the security desk.' },
      { id: 'tg-1-2', text: 'Do not duplicate keys or share access credentials.' },
      { id: 'tg-1-3', text: 'Guests must be registered 24 hours in advance for overnight stays.' },
    ],
  },
  {
    id: 'tg-2',
    icon: <Package size={15} />,
    title: 'Maintenance & Upkeep',
    items: [
      { id: 'tg-2-1', text: 'Submit maintenance requests via the resident portal or front desk.' },
      { id: 'tg-2-2', text: 'Routine inspections are conducted quarterly with 48-hour notice.' },
      { id: 'tg-2-3', text: 'Tenants are responsible for minor repairs under AED 150.' },
    ],
  },
  {
    id: 'tg-3',
    icon: <DollarSign size={15} />,
    title: 'Rent & Payments',
    items: [
      { id: 'tg-3-1', text: 'Rent is due on the 1st of each month. A 5-day grace period applies.' },
      { id: 'tg-3-2', text: 'Late fees of AED 340 apply after the grace period.' },
      { id: 'tg-3-3', text: 'Two consecutive late payments may result in lease review.' },
    ],
  },
  {
    id: 'tg-4',
    icon: <Gavel size={15} />,
    title: 'Community Rules',
    items: [
      { id: 'tg-4-1', text: 'Quiet hours are enforced from 10 PM to 8 AM.' },
      { id: 'tg-4-2', text: 'Pets must be registered and follow community pet policy.' },
      { id: 'tg-4-3', text: 'Common areas must be kept clean and respectful.' },
    ],
  },
];
