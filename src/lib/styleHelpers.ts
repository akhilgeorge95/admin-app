import type { CSSProperties } from 'react';
import { useAppContext } from '../contexts/AppContext';
import type {
  Tenant,
  LeaseAgreement,
  PaymentRecord,
  TeamMember,
  MaintenanceRequest,
} from '../types/admin';

export interface ChipStyle {
  bg: string;
  color: string;
  border: string;
}

/**
 * Style helpers extracted from AdminDashboard so screens and modals can
 * call them without each one re-implementing the same C-derived branches.
 * useAppContext() reads C from context — calling sites use:
 *   const { cardStyle, leaseStatusStyle } = useStyleHelpers();
 */
export function useStyleHelpers() {
  const { C } = useAppContext();

  const cardStyle: CSSProperties = {
    background: C.card,
    border: `1px solid ${C.border}`,
    boxShadow: C.cardShadow,
    transition: 'background 0.4s, border-color 0.4s, box-shadow 0.4s',
  };

  const tenantStatusStyle = (status: Tenant['status']): ChipStyle => {
    if (status === 'Current')
      return { bg: C.emeraldBg, color: C.emeraldText, border: C.emeraldBorder };
    if (status === 'Late') return { bg: C.amberBg, color: C.amberText, border: C.amberBorder };
    if (status === 'Vacating') return { bg: C.skyBg, color: C.skyText, border: C.skyBorder };
    return { bg: C.roseBg, color: C.roseText, border: C.roseBorder };
  };

  const leaseStatusStyle = (status: LeaseAgreement['status']): ChipStyle => {
    if (status === 'Active')
      return { bg: C.emeraldBg, color: C.emeraldText, border: C.emeraldBorder };
    if (status === 'Expiring Soon')
      return { bg: C.amberBg, color: C.amberText, border: C.amberBorder };
    if (status === 'Expired') return { bg: C.roseBg, color: C.roseText, border: C.roseBorder };
    return { bg: C.skyBg, color: C.skyText, border: C.skyBorder };
  };

  const paymentStatusStyle = (status: PaymentRecord['status']): ChipStyle => {
    if (status === 'Paid')
      return { bg: C.emeraldBg, color: C.emeraldText, border: C.emeraldBorder };
    if (status === 'Pending') return { bg: C.amberBg, color: C.amberText, border: C.amberBorder };
    if (status === 'Overdue') return { bg: C.roseBg, color: C.roseText, border: C.roseBorder };
    return { bg: C.skyBg, color: C.skyText, border: C.skyBorder };
  };

  const teamStatusStyle = (status: TeamMember['status']): ChipStyle => {
    if (status === 'On Duty')
      return { bg: C.emeraldBg, color: C.emeraldText, border: C.emeraldBorder };
    if (status === 'Off Duty') return { bg: C.amberBg, color: C.amberText, border: C.amberBorder };
    return { bg: C.skyBg, color: C.skyText, border: C.skyBorder };
  };

  const priorityStyle = (priority: MaintenanceRequest['priority']): ChipStyle => {
    if (priority === 'High') return { bg: C.roseBg, color: C.roseText, border: C.roseBorder };
    if (priority === 'Medium') return { bg: C.amberBg, color: C.amberText, border: C.amberBorder };
    return { bg: C.skyBg, color: C.skyText, border: C.skyBorder };
  };

  const requestStatusStyle = (status: MaintenanceRequest['status']): ChipStyle => {
    if (status === 'Resolved')
      return { bg: C.emeraldBg, color: C.emeraldText, border: C.emeraldBorder };
    if (status === 'In Progress') return { bg: C.skyBg, color: C.skyText, border: C.skyBorder };
    if (status === 'Escalated') return { bg: C.roseBg, color: C.roseText, border: C.roseBorder };
    return { bg: C.amberBg, color: C.amberText, border: C.amberBorder };
  };

  return {
    cardStyle,
    tenantStatusStyle,
    leaseStatusStyle,
    paymentStatusStyle,
    teamStatusStyle,
    priorityStyle,
    requestStatusStyle,
  };
}
