import { Droplets, RefreshCw, Shield, Wrench, Zap } from 'lucide-react';
import type { MaintenanceRequest } from '../types/admin';

export function categoryIcon(cat: MaintenanceRequest['category']) {
  if (cat === 'Electrical') return <Zap size={15} />;
  if (cat === 'Plumbing') return <Droplets size={15} />;
  if (cat === 'HVAC') return <RefreshCw size={15} />;
  if (cat === 'Security') return <Shield size={15} />;
  return <Wrench size={15} />;
}
