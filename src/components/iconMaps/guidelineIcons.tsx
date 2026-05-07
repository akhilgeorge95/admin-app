import type { ReactNode } from 'react';
import { DollarSign, Gavel, Key, Package } from 'lucide-react';

// Server returns string iconKey values for guideline categories; the client
// resolves each to a lucide component. See mock-server/iconKeys.md for the
// authoritative mapping.

const GUIDELINE_ICON_MAP: Record<string, ReactNode> = {
  key: <Key size={15} />,
  package: <Package size={15} />,
  dollar: <DollarSign size={15} />,
  gavel: <Gavel size={15} />,
};

export function getGuidelineIcon(key: string): ReactNode {
  return GUIDELINE_ICON_MAP[key] ?? <Key size={15} />;
}
