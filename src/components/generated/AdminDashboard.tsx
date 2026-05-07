import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { AppContext, type AppContextValue } from '../../contexts/AppContext';
import { Building2, Users, Wrench, ChevronRight, Bell, Search, TrendingUp, AlertCircle, CheckCircle2, Clock, User, Phone, Mail, MapPin, Star, Shield, Filter, Plus, X, Home, BarChart3, Settings, LogOut, Activity, Calendar, CreditCard, Menu, Eye, MessageSquare, FileText, Moon, Sun, Zap, Droplets, Package, Camera, Edit2, Ban, RefreshCw, ArrowUpRight, ArrowDownRight, Hash, Key, UserCheck, DollarSign, FileSignature, Gavel, Info, Send, ChevronDown, BookOpen, AlertTriangle, ReceiptText, Handshake, PhoneCall } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../lib/utils';
import { goldGrad, SERIF, SANS, NUM } from '../../lib/tokens';
import { Badge, BottomSheet, Divider, GoldBtn } from '../ui/SharedPrimitives';
import { useStyleHelpers } from '../../lib/styleHelpers';
import { TenantLeaseModal } from '../modals/TenantLeaseModal';
import { TenantGuidelinesModal } from '../modals/TenantGuidelinesModal';
import { NotificationsModal } from '../modals/NotificationsModal';
import { FiltersModal } from '../modals/FiltersModal';
import { PropertyBreakdownModal } from '../modals/PropertyBreakdownModal';
import { TenantDetailModal } from '../modals/TenantDetailModal';
import { TenantPaymentsModal } from '../modals/TenantPaymentsModal';
import { TenantCommunicationModal } from '../modals/TenantCommunicationModal';
import { TeamDetailModal } from '../modals/TeamDetailModal';
import { MaintenanceDetailModal } from '../modals/MaintenanceDetailModal';
import { AddTenantModal } from '../modals/AddTenantModal';
import { AddTeamModal } from '../modals/AddTeamModal';
import { MessageTeamModal } from '../modals/MessageTeamModal';
import { AssignTaskModal } from '../modals/AssignTaskModal';
import { AssignRequestModal } from '../modals/AssignRequestModal';
import { OverviewScreen } from '../screens/OverviewScreen';
import { TenantsScreen } from '../screens/TenantsScreen';
import { MaintenanceScreen } from '../screens/MaintenanceScreen';
import { TeamScreen } from '../screens/TeamScreen';
import type {
  AdminTab,
  AdminModal,
  Tenant,
  LeaseAgreement,
  PaymentRecord,
  TeamMember,
  MaintenanceRequest,
  AdminNotification,
  KpiCard,
} from '../../types/admin';

// Domain types moved to src/types/admin.ts (action 06 sub-2 / pre-action 08).

// ─── THEME PALETTES ───────────────────────────────────────────────────────────
// Action 07: every value resolves to a CSS custom property defined in
// src/styles/theme.css. LIGHT and DARK are byte-identical now — toggling
// the .dark class on <html> flips the values via CSS, not via React.
const LIGHT = {
  bg: 'var(--c-bg)',
  card: 'var(--c-card)',
  elevated: 'var(--c-elevated)',
  border: 'var(--c-border)',
  borderLight: 'var(--c-border-light)',
  gold: 'var(--c-gold)',
  goldLight: 'var(--c-gold-light)',
  goldBg: 'var(--c-gold-bg)',
  goldBorder: 'var(--c-gold-border)',
  sienna: 'var(--c-sienna)',
  umber: 'var(--c-umber)',
  espresso: 'var(--c-espresso)',
  white: 'var(--c-white)',
  roseText: 'var(--c-rose-text)',
  roseBg: 'var(--c-rose-bg)',
  roseBorder: 'var(--c-rose-border)',
  skyText: 'var(--c-sky-text)',
  skyBg: 'var(--c-sky-bg)',
  skyBorder: 'var(--c-sky-border)',
  violetText: 'var(--c-violet-text)',
  violetBg: 'var(--c-violet-bg)',
  violetBorder: 'var(--c-violet-border)',
  emeraldText: 'var(--c-emerald-text)',
  emeraldBg: 'var(--c-emerald-bg)',
  emeraldBorder: 'var(--c-emerald-border)',
  amberText: 'var(--c-amber-text)',
  amberBg: 'var(--c-amber-bg)',
  amberBorder: 'var(--c-amber-border)',
  orangeText: 'var(--c-orange-text)',
  orangeBg: 'var(--c-orange-bg)',
  orangeBorder: 'var(--c-orange-border)',
  heroGrad: 'var(--c-hero-grad)',
  cardShadow: 'var(--c-card-shadow)',
  navBg: 'var(--c-nav-bg)',
  headerBg: 'var(--c-header-bg)',
  overlayBg: 'var(--c-overlay-bg)',
};
const DARK = LIGHT;
// Typography tokens + goldGrad imported from src/lib/tokens.ts (action 03)

// ─── MOCK DATA ────────────────────────────────────────────────────────────────
export const TENANTS: Tenant[] = [{
  id: 'ten-1',
  name: 'Sarah Jenkins',
  email: 's.jenkins@email.com',
  phone: '+1 (310) 555-0182',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=SarahJ',
  unit: 'Unit 402',
  property: 'Skyline Heights',
  leaseStart: 'Jan 1, 2023',
  leaseEnd: 'Dec 31, 2023',
  monthlyRent: 'AED 4,200',
  status: 'Current',
  paymentHistory: 98,
  openRequests: 1,
  moveInDate: 'Jan 1, 2023',
  balance: 'AED 0',
  balancePositive: true,
  emergencyContact: 'Tom Jenkins',
  emergencyPhone: '+1 (310) 555-0199',
  notes: 'Long-term tenant. Always pays on time. Requested lease renewal.'
}, {
  id: 'ten-2',
  name: 'Mark Liu',
  email: 'mark.liu@techcorp.io',
  phone: '+1 (424) 555-0834',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=MarkL',
  unit: 'Suite 18B',
  property: 'Marble Crest',
  leaseStart: 'Mar 15, 2023',
  leaseEnd: 'Mar 14, 2024',
  monthlyRent: 'AED 6,800',
  status: 'Late',
  paymentHistory: 74,
  openRequests: 2,
  moveInDate: 'Mar 15, 2023',
  balance: 'AED -6,800',
  balancePositive: false,
  emergencyContact: 'Linda Liu',
  emergencyPhone: '+1 (424) 555-0801',
  notes: 'Late payment this month. Second occurrence in 6 months. Follow up required.'
}, {
  id: 'ten-3',
  name: 'Ana Reyes',
  email: 'ana.reyes@gmail.com',
  phone: '+1 (213) 555-0355',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=AnaR',
  unit: 'Villa 3',
  property: 'Azure Palms',
  leaseStart: 'Jun 1, 2022',
  leaseEnd: 'May 31, 2024',
  monthlyRent: 'AED 9,500',
  status: 'Current',
  paymentHistory: 100,
  openRequests: 0,
  moveInDate: 'Jun 1, 2022',
  balance: 'AED 0',
  balancePositive: true,
  emergencyContact: 'Carlos Reyes',
  emergencyPhone: '+1 (213) 555-0300',
  notes: 'Excellent tenant. Premium villa occupant. VIP treatment.'
}, {
  id: 'ten-4',
  name: 'Tom Bradley',
  email: 't.bradley@designco.com',
  phone: '+1 (323) 555-0613',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=TomB',
  unit: 'Unit 6A',
  property: 'Meridian Tower',
  leaseStart: 'Sep 1, 2023',
  leaseEnd: 'Aug 31, 2024',
  monthlyRent: 'AED 3,600',
  status: 'Current',
  paymentHistory: 91,
  openRequests: 1,
  moveInDate: 'Sep 1, 2023',
  balance: 'AED 0',
  balancePositive: true,
  emergencyContact: 'Helen Bradley',
  emergencyPhone: '+1 (323) 555-0650',
  notes: 'New tenant. Settling in well.'
}, {
  id: 'ten-5',
  name: 'Elena Vasquez',
  email: 'e.vasquez@creative.ae',
  phone: '+971 50 234 9901',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ElenaV',
  unit: 'Unit 210',
  property: 'Skyline Heights',
  leaseStart: 'Feb 1, 2023',
  leaseEnd: 'Jan 31, 2024',
  monthlyRent: 'AED 3,900',
  status: 'Vacating',
  paymentHistory: 88,
  openRequests: 0,
  moveInDate: 'Feb 1, 2023',
  balance: 'AED 0',
  balancePositive: true,
  emergencyContact: 'Jose Vasquez',
  emergencyPhone: '+971 50 234 9900',
  notes: 'Moving out end of January. Awaiting deposit refund processing.'
}, {
  id: 'ten-6',
  name: 'Raj Kapoor',
  email: 'raj.k@finance.in',
  phone: '+1 (310) 555-0777',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=RajK',
  unit: 'Suite 5C',
  property: 'Marble Crest',
  leaseStart: 'Nov 1, 2022',
  leaseEnd: 'Oct 31, 2023',
  monthlyRent: 'AED 5,200',
  status: 'Delinquent',
  paymentHistory: 42,
  openRequests: 3,
  moveInDate: 'Nov 1, 2022',
  balance: 'AED -10,400',
  balancePositive: false,
  emergencyContact: 'Priya Kapoor',
  emergencyPhone: '+1 (310) 555-0788',
  notes: 'Two months overdue. Formal notice issued. Legal review pending.'
}];
export const LEASE_AGREEMENTS: LeaseAgreement[] = [{
  id: 'lease-1',
  tenantId: 'ten-1',
  tenantName: 'Sarah Jenkins',
  unit: 'Unit 402',
  property: 'Skyline Heights',
  startDate: 'Jan 1, 2023',
  endDate: 'Dec 31, 2023',
  monthlyRent: 'AED 4,200',
  securityDeposit: 'AED 8,400',
  status: 'Expiring Soon',
  renewalOffered: true
}, {
  id: 'lease-2',
  tenantId: 'ten-2',
  tenantName: 'Mark Liu',
  unit: 'Suite 18B',
  property: 'Marble Crest',
  startDate: 'Mar 15, 2023',
  endDate: 'Mar 14, 2024',
  monthlyRent: 'AED 6,800',
  securityDeposit: 'AED 13,600',
  status: 'Active',
  renewalOffered: false
}, {
  id: 'lease-3',
  tenantId: 'ten-3',
  tenantName: 'Ana Reyes',
  unit: 'Villa 3',
  property: 'Azure Palms',
  startDate: 'Jun 1, 2022',
  endDate: 'May 31, 2024',
  monthlyRent: 'AED 9,500',
  securityDeposit: 'AED 19,000',
  status: 'Active',
  renewalOffered: false
}, {
  id: 'lease-4',
  tenantId: 'ten-6',
  tenantName: 'Raj Kapoor',
  unit: 'Suite 5C',
  property: 'Marble Crest',
  startDate: 'Nov 1, 2022',
  endDate: 'Oct 31, 2023',
  monthlyRent: 'AED 5,200',
  securityDeposit: 'AED 10,400',
  status: 'Expired',
  renewalOffered: false
}, {
  id: 'lease-5',
  tenantId: 'ten-5',
  tenantName: 'Elena Vasquez',
  unit: 'Unit 210',
  property: 'Skyline Heights',
  startDate: 'Feb 1, 2023',
  endDate: 'Jan 31, 2024',
  monthlyRent: 'AED 3,900',
  securityDeposit: 'AED 7,800',
  status: 'Expiring Soon',
  renewalOffered: false
}];
export const PAYMENT_RECORDS: PaymentRecord[] = [{
  id: 'pay-1',
  tenantId: 'ten-1',
  tenantName: 'Sarah Jenkins',
  amount: 'AED 4,200',
  dueDate: 'Nov 1, 2023',
  paidDate: 'Oct 30, 2023',
  status: 'Paid',
  type: 'Rent',
  month: 'Nov 2023'
}, {
  id: 'pay-2',
  tenantId: 'ten-2',
  tenantName: 'Mark Liu',
  amount: 'AED 6,800',
  dueDate: 'Nov 1, 2023',
  paidDate: null,
  status: 'Overdue',
  type: 'Rent',
  month: 'Nov 2023'
}, {
  id: 'pay-3',
  tenantId: 'ten-3',
  tenantName: 'Ana Reyes',
  amount: 'AED 9,500',
  dueDate: 'Nov 1, 2023',
  paidDate: 'Nov 1, 2023',
  status: 'Paid',
  type: 'Rent',
  month: 'Nov 2023'
}, {
  id: 'pay-4',
  tenantId: 'ten-4',
  tenantName: 'Tom Bradley',
  amount: 'AED 3,600',
  dueDate: 'Nov 1, 2023',
  paidDate: null,
  status: 'Pending',
  type: 'Rent',
  month: 'Nov 2023'
}, {
  id: 'pay-5',
  tenantId: 'ten-6',
  tenantName: 'Raj Kapoor',
  amount: 'AED 10,400',
  dueDate: 'Oct 1, 2023',
  paidDate: null,
  status: 'Overdue',
  type: 'Rent',
  month: 'Oct–Nov 2023'
}, {
  id: 'pay-6',
  tenantId: 'ten-2',
  tenantName: 'Mark Liu',
  amount: 'AED 340',
  dueDate: 'Nov 5, 2023',
  paidDate: null,
  status: 'Overdue',
  type: 'Late Fee',
  month: 'Nov 2023'
}];
export const TEAM_MEMBERS: TeamMember[] = [{
  id: 'team-1',
  name: 'Diego Reyes',
  role: 'Head of Maintenance',
  email: 'd.reyes@skyline.com',
  phone: '+1 (213) 555-0147',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Diego',
  department: 'Facilities',
  status: 'On Duty',
  assignedTasks: 8,
  completedTasks: 142,
  rating: 4.9,
  joinDate: 'Feb 2019',
  specialty: 'HVAC & Electrical'
}, {
  id: 'team-2',
  name: 'Priya Nair',
  role: 'Property Manager',
  email: 'p.nair@skyline.com',
  phone: '+1 (310) 555-0264',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Priya',
  department: 'Management',
  status: 'On Duty',
  assignedTasks: 14,
  completedTasks: 389,
  rating: 4.8,
  joinDate: 'Jun 2020',
  specialty: 'Lease & Compliance'
}, {
  id: 'team-3',
  name: 'Kwame Asante',
  role: 'Security Lead',
  email: 'k.asante@skyline.com',
  phone: '+1 (424) 555-0391',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Kwame',
  department: 'Security',
  status: 'On Duty',
  assignedTasks: 3,
  completedTasks: 210,
  rating: 4.7,
  joinDate: 'Jan 2021',
  specialty: 'Access & Surveillance'
}, {
  id: 'team-4',
  name: 'Mei Lin Zhao',
  role: 'Concierge Manager',
  email: 'm.zhao@skyline.com',
  phone: '+1 (323) 555-0512',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mei',
  department: 'Hospitality',
  status: 'Off Duty',
  assignedTasks: 0,
  completedTasks: 94,
  rating: 5.0,
  joinDate: 'Apr 2022',
  specialty: 'Resident Relations'
}, {
  id: 'team-5',
  name: 'Luca Ferrari',
  role: 'Maintenance Tech',
  email: 'l.ferrari@skyline.com',
  phone: '+1 (310) 555-0673',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Luca',
  department: 'Facilities',
  status: 'On Duty',
  assignedTasks: 5,
  completedTasks: 67,
  rating: 4.6,
  joinDate: 'Sep 2023',
  specialty: 'Plumbing & General'
}, {
  id: 'team-6',
  name: 'Aisha Okafor',
  role: 'Finance Officer',
  email: 'a.okafor@skyline.com',
  phone: '+1 (213) 555-0784',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aisha',
  department: 'Finance',
  status: 'On Leave',
  assignedTasks: 0,
  completedTasks: 56,
  rating: 4.9,
  joinDate: 'Mar 2023',
  specialty: 'Billing & Invoicing'
}];
export const MAINTENANCE_REQUESTS: MaintenanceRequest[] = [{
  id: 'maint-1',
  title: 'HVAC Unit Failure',
  category: 'HVAC',
  priority: 'High',
  status: 'Escalated',
  tenant: 'Sarah Jenkins',
  unit: 'Unit 402',
  property: 'Skyline Heights',
  assignedTo: 'Diego Reyes',
  submittedDate: 'Oct 24, 2023',
  dueDate: 'Oct 25, 2023',
  description: 'Central AC has stopped working entirely. Tenant reports the unit makes a loud noise before shutting off.'
}, {
  id: 'maint-2',
  title: 'Burst Pipe – Bathroom',
  category: 'Plumbing',
  priority: 'High',
  status: 'In Progress',
  tenant: 'Mark Liu',
  unit: 'Suite 18B',
  property: 'Marble Crest',
  assignedTo: 'Luca Ferrari',
  submittedDate: 'Oct 23, 2023',
  dueDate: 'Oct 24, 2023',
  description: 'Water leak under the bathroom sink. Mold visible on cabinet floor.'
}, {
  id: 'maint-3',
  title: 'Lobby Light Fixtures',
  category: 'Electrical',
  priority: 'Medium',
  status: 'Open',
  tenant: 'Building Admin',
  unit: 'Common Area',
  property: 'Meridian Tower',
  assignedTo: 'Unassigned',
  submittedDate: 'Oct 22, 2023',
  dueDate: 'Oct 28, 2023',
  description: 'Two lobby ceiling light fixtures have gone out. Requires bulb replacement and wiring check.'
}, {
  id: 'maint-4',
  title: 'WiFi Router Replacement',
  category: 'General',
  priority: 'Low',
  status: 'Open',
  tenant: 'Tom Bradley',
  unit: 'Unit 6A',
  property: 'Meridian Tower',
  assignedTo: 'Unassigned',
  submittedDate: 'Oct 21, 2023',
  dueDate: 'Nov 2, 2023',
  description: 'In-unit WiFi router provided by management has stopped connecting since last firmware update.'
}, {
  id: 'maint-5',
  title: 'Gate Access Card Issue',
  category: 'Security',
  priority: 'Medium',
  status: 'Resolved',
  tenant: 'Ana Reyes',
  unit: 'Villa 3',
  property: 'Azure Palms',
  assignedTo: 'Kwame Asante',
  submittedDate: 'Oct 19, 2023',
  dueDate: 'Oct 21, 2023',
  description: 'Tenant unable to access parking gate. Card reader not responding.'
}];
export const ADMIN_NOTIFICATIONS: AdminNotification[] = [{
  id: 'an-1',
  title: 'Escalated: HVAC Failure',
  description: 'Unit 402 HVAC request is past due. Tenant satisfaction at risk.',
  time: '5m ago',
  type: 'alert',
  read: false
}, {
  id: 'an-2',
  title: 'Rent Overdue — Raj Kapoor',
  description: 'Suite 5C — 2 months outstanding. AED 10,400 balance due.',
  time: '1h ago',
  type: 'payment',
  read: false
}, {
  id: 'an-3',
  title: 'Lease Expiring — Sarah Jenkins',
  description: 'Unit 402 lease expires Dec 31. Renewal offer sent.',
  time: '3h ago',
  type: 'tenant',
  read: false
}, {
  id: 'an-4',
  title: 'New Maintenance Request',
  description: 'Tom Bradley submitted a WiFi router issue at Unit 6A.',
  time: '6h ago',
  type: 'maintenance',
  read: true
}, {
  id: 'an-5',
  title: 'Move-Out Notice Received',
  description: 'Elena Vasquez — Unit 210 — vacating Jan 31, 2024.',
  time: 'Yesterday',
  type: 'tenant',
  read: true
}];
export const TENANT_GUIDELINES = [{
  id: 'tg-1',
  icon: <Key size={15} />,
  title: 'Access & Security',
  items: [{
    id: 'tg-1-1',
    text: 'Report lost access cards immediately to the security desk.'
  }, {
    id: 'tg-1-2',
    text: 'Do not duplicate keys or share access credentials.'
  }, {
    id: 'tg-1-3',
    text: 'Guests must be registered 24 hours in advance for overnight stays.'
  }]
}, {
  id: 'tg-2',
  icon: <Package size={15} />,
  title: 'Maintenance & Upkeep',
  items: [{
    id: 'tg-2-1',
    text: 'Submit maintenance requests via the resident portal or front desk.'
  }, {
    id: 'tg-2-2',
    text: 'Routine inspections are conducted quarterly with 48-hour notice.'
  }, {
    id: 'tg-2-3',
    text: 'Tenants are responsible for minor repairs under AED 150.'
  }]
}, {
  id: 'tg-3',
  icon: <DollarSign size={15} />,
  title: 'Rent & Payments',
  items: [{
    id: 'tg-3-1',
    text: 'Rent is due on the 1st of each month. A 5-day grace period applies.'
  }, {
    id: 'tg-3-2',
    text: 'Late fees of AED 340 apply after the grace period.'
  }, {
    id: 'tg-3-3',
    text: 'Two consecutive late payments may result in lease review.'
  }]
}, {
  id: 'tg-4',
  icon: <Gavel size={15} />,
  title: 'Community Rules',
  items: [{
    id: 'tg-4-1',
    text: 'Quiet hours are enforced from 10 PM to 8 AM.'
  }, {
    id: 'tg-4-2',
    text: 'Pets must be registered and follow community pet policy.'
  }, {
    id: 'tg-4-3',
    text: 'Common areas must be kept clean and respectful.'
  }]
}];
export const PROPERTY_BREAKDOWN = [{
  id: 'pb-1',
  name: 'Skyline Heights',
  units: 48,
  occupied: 46,
  revenue: 'AED 85,100',
  status: 'Active' as const
}, {
  id: 'pb-2',
  name: 'Marble Crest Residences',
  units: 36,
  occupied: 34,
  revenue: 'AED 115,600',
  status: 'Active' as const
}, {
  id: 'pb-3',
  name: 'The Meridian Tower',
  units: 60,
  occupied: 55,
  revenue: 'AED 66,000',
  status: 'Active' as const
}, {
  id: 'pb-4',
  name: 'Azure Palms Estate',
  units: 12,
  occupied: 10,
  revenue: 'AED 65,000',
  status: 'Active' as const
}];

// ─── ANIMATION VARIANTS ───────────────────────────────────────────────────────
export const fadeUp = {
  hidden: {
    opacity: 0,
    y: 16
  },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.38,
      delay: i * 0.07,
      ease: [0.22, 1, 0.36, 1]
    }
  }),
  exit: {
    opacity: 0,
    y: -8,
    transition: {
      duration: 0.2
    }
  }
};
export const fadeIn = {
  hidden: {
    opacity: 0,
    y: 10
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.32,
      ease: [0.22, 1, 0.36, 1]
    }
  },
  exit: {
    opacity: 0,
    y: -6,
    transition: {
      duration: 0.18
    }
  }
};
export const scaleIn = {
  hidden: {
    opacity: 0,
    scale: 0.92
  },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.35,
      delay: i * 0.06,
      ease: [0.22, 1, 0.36, 1]
    }
  })
};
export const slideInLeft = {
  hidden: {
    opacity: 0,
    x: -18
  },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.34,
      delay: i * 0.065,
      ease: [0.22, 1, 0.36, 1]
    }
  })
};

// ─── MAIN COMPONENT ───────────────────────────────────────────────────────────
export const AdminDashboard = () => {
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem('theme') !== 'light';
    } catch {
      return true;
    }
  });
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    } catch {
      // localStorage unavailable
    }
  }, [isDark]);
  const C = isDark ? DARK : LIGHT;
  // Tab state is derived from the URL so refresh / bookmark / browser-back
  // work. setActiveTab(tab) becomes navigate('/' + tab). Real <Routes>
  // splitting waits until action 06 extracts the per-section render funcs.
  const location = useLocation();
  const navigate = useNavigate();
  const activeTab: AdminTab = useMemo(() => {
    const p = location.pathname;
    if (p.startsWith('/tenants')) return 'tenants';
    if (p.startsWith('/maintenance')) return 'maintenance';
    if (p.startsWith('/team')) return 'team';
    return 'overview';
  }, [location.pathname]);
  const setActiveTab = useCallback(
    (tab: AdminTab) => {
      navigate(tab === 'overview' ? '/' : `/${tab}`);
    },
    [navigate]
  );
  const [activeModal, setActiveModal] = useState<AdminModal>(null);
  const [selectedTenant, setSelectedTenant] = useState<Tenant | null>(null);
  const [selectedTeamMember, setSelectedTeamMember] = useState<TeamMember | null>(null);
  const [selectedRequest, setSelectedRequest] = useState<MaintenanceRequest | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [filterPriority, setFilterPriority] = useState<string>('All');
  const [filterProperty, setFilterProperty] = useState<string>('All');
  const [activeDept, setActiveDept] = useState('All');
  const [maintenanceStatusFilter, setMaintenanceStatusFilter] = useState<string>('All');
  const unreadCount = ADMIN_NOTIFICATIONS.filter(n => !n.read).length;
  // Form state for message-team / assign-task / assign-request / tenant-comm /
  // tenant-guidelines moved into the respective modal components in action 06
  // sub-3 / sub-5; this layout no longer owns it.
  const {
    cardStyle,
    tenantStatusStyle,
    leaseStatusStyle,
    paymentStatusStyle,
    teamStatusStyle,
    priorityStyle,
    requestStatusStyle,
  } = useStyleHelpers();
  const openModal = useCallback((modal: AdminModal | string | null) => {
    setIsMenuOpen(false);
    setActiveModal(modal as AdminModal);
  }, []);
  const closeModal = useCallback(() => {
    setActiveModal(null);
    setSelectedTenant(null);
    setSelectedTeamMember(null);
    setSelectedRequest(null);
  }, []);
  // tenantStatusStyle / leaseStatusStyle / paymentStatusStyle /
  // teamStatusStyle / priorityStyle / requestStatusStyle moved to
  // src/lib/styleHelpers.ts (action 06 sub-2). Imported via useStyleHelpers().

  // BottomSheet moved to src/components/ui/SharedPrimitives.tsx (action 06
  // sub-1). It now reads C + isDark from AppContext.


















  // ─── SIDE MENU ────────────────────────────────────────────────────────────
  const SIDE_MENU_NAV = [{
    id: 'sm-1',
    label: 'Overview',
    icon: <Home size={16} />,
    tab: 'overview' as AdminTab
  }, {
    id: 'sm-2',
    label: 'Tenants',
    icon: <Users size={16} />,
    tab: 'tenants' as AdminTab
  }, {
    id: 'sm-3',
    label: 'Maintenance',
    icon: <Wrench size={16} />,
    tab: 'maintenance' as AdminTab
  }, {
    id: 'sm-4',
    label: 'Team',
    icon: <Shield size={16} />,
    tab: 'team' as AdminTab
  }];

  // ─── MAIN RENDER ──────────────────────────────────────────────────────────
  // Action 05: provide cross-cutting state to extracted screens/modals.
  // Memoized so consumers only re-render when shared state changes.
  const appContextValue = useMemo<AppContextValue>(
    () => ({
      isDark,
      setIsDark,
      C,
      displayName: 'Sarah Jenkins',
      openModal,
      closeModal,
    }),
    [isDark, C, openModal, closeModal]
  );

  return <AppContext.Provider value={appContextValue}>
    <motion.div className="flex flex-col min-h-screen max-w-md mx-auto relative overflow-hidden" animate={{
    background: C.bg
  }} transition={{
    duration: 0.45,
    ease: [0.22, 1, 0.36, 1]
  }} style={{
    fontFamily: SANS
  }}>

      {/* Side Menu */}
      <AnimatePresence>
        {isMenuOpen && <div>
            <motion.div initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} exit={{
          opacity: 0
        }} onClick={() => setIsMenuOpen(false)} className="absolute inset-0 z-40 backdrop-blur-sm" style={{
          background: C.overlayBg
        }} />
            <motion.div initial={{
          x: '-100%'
        }} animate={{
          x: 0
        }} exit={{
          x: '-100%'
        }} transition={{
          type: 'spring',
          damping: 30,
          stiffness: 240
        }} className="absolute inset-y-0 left-0 w-4/5 z-50 p-6 flex flex-col" style={{
          background: C.card,
          borderRight: `1px solid ${C.border}`,
          boxShadow: isDark ? '4px 0 24px rgba(0,0,0,0.4)' : '4px 0 24px rgba(44,36,32,0.10)',
          transition: 'background 0.4s'
        }}>
              <div className="mb-6">
                <div className="flex items-center gap-2.5 mb-1">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{
                background: goldGrad
              }}>
                    <Shield size={14} style={{
                  color: '#FAF7F2'
                }} />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold tracking-wider uppercase" style={{
                  fontFamily: SERIF,
                  color: C.espresso,
                  transition: 'color 0.4s'
                }}>Admin Portal</h2>
                    <p className="text-[9px] tracking-[0.2em] uppercase" style={{
                  color: C.gold,
                  fontFamily: SANS
                }}>Skyline Heights Group</p>
                  </div>
                </div>
              </div>
              <div className="h-px mb-5" style={{
            background: `linear-gradient(90deg, ${C.goldBorder}, transparent)`
          }} />
              <div className="flex-1 space-y-1">
                {SIDE_MENU_NAV.map(item => <button key={item.id} onClick={() => {
              setActiveTab(item.tab);
              setIsMenuOpen(false);
            }} className="w-full text-left p-3.5 rounded-xl flex items-center gap-3 transition-colors" style={activeTab === item.tab ? {
              background: C.goldBg,
              border: `1px solid ${C.goldBorder}`
            } : {
              color: C.umber
            }}>
                    <div className="p-2 rounded-xl flex-shrink-0" style={activeTab === item.tab ? {
                background: goldGrad,
                color: '#FAF7F2'
              } : {
                background: C.elevated,
                color: C.gold,
                transition: 'background 0.4s'
              }}>
                      {item.icon}
                    </div>
                    <span className="font-medium text-sm" style={{
                fontFamily: SANS,
                color: activeTab === item.tab ? C.gold : C.umber
              }}>{item.label}</span>
                    {activeTab === item.tab && <ChevronRight size={12} className="ml-auto" style={{
                color: C.gold
              }} />}
                  </button>)}
              </div>
              <div className="mt-auto pt-5" style={{
            borderTop: `1px solid ${C.border}`
          }}>
                <div className="flex items-center gap-3 p-3.5 rounded-2xl mb-3" style={{
              background: C.heroGrad,
              border: `1px solid ${C.goldBorder}`,
              transition: 'background 0.4s'
            }}>
                  <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0" style={{
                border: `2px solid rgba(212,175,106,0.3)`
              }}>
                    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin" alt="Admin avatar" className="w-full h-full" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold" style={{
                  color: C.espresso,
                  fontFamily: SANS,
                  transition: 'color 0.4s'
                }}>Super Admin</p>
                    <p className="text-xs" style={{
                  color: C.umber,
                  fontFamily: SANS
                }}>admin@skylineheights.com</p>
                  </div>
                </div>
                <button className="w-full flex items-center gap-3 p-3.5 rounded-xl" style={{
              color: C.roseText
            }}>
                  <LogOut size={15} />
                  <span className="text-sm font-medium" style={{
                fontFamily: SANS
              }}>Sign Out</span>
                </button>
              </div>
            </motion.div>
          </div>}
      </AnimatePresence>

      {/* Modals */}
      <TenantDetailModal open={activeModal === 'tenant-detail'} tenant={selectedTenant} />
      <TenantLeaseModal open={activeModal === 'tenant-lease'} />
      <TenantPaymentsModal open={activeModal === 'tenant-payments'} />
      <TenantCommunicationModal
        open={activeModal === 'tenant-communication'}
        tenant={selectedTenant}
      />
      <TenantGuidelinesModal open={activeModal === 'tenant-guidelines'} />
      <TeamDetailModal open={activeModal === 'team-detail'} member={selectedTeamMember} />
      <MaintenanceDetailModal
        open={activeModal === 'maintenance-detail'}
        request={selectedRequest}
        setSelectedTeamMember={setSelectedTeamMember}
      />
      <AssignRequestModal open={activeModal === 'assign-request'} request={selectedRequest} />
      <NotificationsModal open={activeModal === 'notifications'} />
      <FiltersModal
        open={activeModal === 'filters'}
        activeTab={activeTab}
        filterStatus={filterStatus}
        setFilterStatus={setFilterStatus}
        filterPriority={filterPriority}
        setFilterPriority={setFilterPriority}
        filterProperty={filterProperty}
        setFilterProperty={setFilterProperty}
      />
      <PropertyBreakdownModal open={activeModal === 'property-breakdown'} />
      <AddTenantModal open={activeModal === 'add-tenant'} />
      <AddTeamModal open={activeModal === 'add-team'} />
      <MessageTeamModal open={activeModal === 'message-team'} member={selectedTeamMember} />
      <AssignTaskModal open={activeModal === 'assign-task'} member={selectedTeamMember} />

      {/* Header */}
      <motion.header className="px-5 py-4 flex items-center justify-between sticky top-0 z-30" animate={{
      background: C.headerBg,
      borderBottomColor: C.border
    }} transition={{
      duration: 0.45
    }} style={{
      backdropFilter: 'blur(20px)',
      borderBottom: `1px solid ${C.border}`
    }}>
        <motion.button aria-label="Open menu" onClick={() => setIsMenuOpen(true)} className="p-2 -ml-1" style={{
        color: C.umber,
        transition: 'color 0.4s'
      }} whileTap={{
        scale: 0.88,
        rotate: -10
      }} whileHover={{
        color: C.gold
      }}>
          <Menu size={22} />
        </motion.button>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded flex items-center justify-center" style={{
          background: goldGrad
        }}>
            <Shield size={11} style={{
            color: '#FAF7F2'
          }} />
          </div>
          <span className="font-semibold text-sm tracking-[0.1em] uppercase" style={{
          fontFamily: SERIF,
          color: C.espresso,
          transition: 'color 0.4s'
        }}>Admin</span>
          <span className="text-[10px] px-2 py-0.5 rounded-full" style={{
          color: C.umber,
          fontFamily: SANS
        }}>Super</span>
        </div>
        <div className="flex items-center gap-2">
          <motion.button aria-label="Toggle dark mode" onClick={() => setIsDark(!isDark)} className="p-2 rounded-xl" style={{
          background: C.elevated,
          color: C.gold,
          border: `1px solid ${C.goldBorder}`
        }} whileTap={{
          scale: 0.9
        }}>
            {isDark ? <Sun size={14} /> : <Moon size={14} />}
          </motion.button>
          <motion.button aria-label="Notifications" onClick={() => openModal('notifications')} className="relative p-2 rounded-xl" style={{
          background: C.elevated,
          color: C.umber,
          border: `1px solid ${C.border}`
        }} whileTap={{
          scale: 0.9
        }}>
            <Bell size={18} style={{
            color: C.gold
          }} />
            {unreadCount > 0 && <motion.span className="absolute -top-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold" style={{
            background: goldGrad,
            color: '#FAF7F2',
            fontFamily: NUM
          }} animate={{
            scale: [1, 1.2, 1]
          }} transition={{
            duration: 2,
            repeat: Infinity,
            repeatDelay: 3
          }}>
                {unreadCount}
              </motion.span>}
          </motion.button>
        </div>
      </motion.header>

      {/* Gold accent line */}
      <div className="h-px w-full" style={{
      background: `linear-gradient(90deg, transparent 5%, ${isDark ? 'rgba(212,175,106,0.25)' : 'rgba(184,146,74,0.3)'} 50%, transparent 95%)`,
      transition: 'background 0.4s'
    }} />

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <AnimatePresence mode="wait" initial={false}>
          <Routes location={location} key={location.pathname}>
            <Route
              index
              element={
                <OverviewScreen
                  setActiveTab={setActiveTab}
                  setFilterStatus={setFilterStatus}
                  setSelectedRequest={setSelectedRequest}
                />
              }
            />
            <Route
              path="tenants"
              element={
                <TenantsScreen
                  searchQuery={searchQuery}
                  setSearchQuery={setSearchQuery}
                  filterStatus={filterStatus}
                  filterProperty={filterProperty}
                  setFilterProperty={setFilterProperty}
                  setSelectedTenant={setSelectedTenant}
                />
              }
            />
            <Route
              path="maintenance"
              element={
                <MaintenanceScreen
                  searchQuery={searchQuery}
                  setSearchQuery={setSearchQuery}
                  filterStatus={filterStatus}
                  filterPriority={filterPriority}
                  maintenanceStatusFilter={maintenanceStatusFilter}
                  setMaintenanceStatusFilter={setMaintenanceStatusFilter}
                  setSelectedRequest={setSelectedRequest}
                />
              }
            />
            <Route
              path="team"
              element={
                <TeamScreen
                  searchQuery={searchQuery}
                  setSearchQuery={setSearchQuery}
                  activeDept={activeDept}
                  setActiveDept={setActiveDept}
                  setSelectedTeamMember={setSelectedTeamMember}
                />
              }
            />
          </Routes>
        </AnimatePresence>
      </main>

      {/* Bottom Navigation */}
      <motion.nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto px-6 py-3 flex justify-around items-center z-40" animate={{
      background: C.navBg,
      borderTopColor: C.border
    }} transition={{
      duration: 0.45
    }} style={{
      backdropFilter: 'blur(24px)',
      borderTop: `1px solid ${C.border}`
    }}>
        <div className="absolute top-0 left-10 right-10 h-px" style={{
        background: `linear-gradient(90deg, transparent, ${isDark ? 'rgba(212,175,106,0.2)' : 'rgba(184,146,74,0.25)'}, transparent)`,
        transition: 'background 0.4s'
      }} />
        {[{
        tab: 'overview' as AdminTab,
        icon: Home,
        label: 'Overview'
      }, {
        tab: 'tenants' as AdminTab,
        icon: Users,
        label: 'Tenants'
      }, {
        tab: 'maintenance' as AdminTab,
        icon: Wrench,
        label: 'Requests'
      }, {
        tab: 'team' as AdminTab,
        icon: Shield,
        label: 'Team'
      }].map(item => <motion.button key={item.tab} onClick={() => setActiveTab(item.tab)} className="flex flex-col items-center gap-1 relative" style={{
        color: activeTab === item.tab ? C.gold : C.sienna
      }} animate={{
        color: activeTab === item.tab ? C.gold : C.sienna
      }} transition={{
        duration: 0.25
      }} whileTap={{
        scale: 0.85
      }}>
            <motion.div animate={{
          scale: activeTab === item.tab ? 1.15 : 1,
          y: activeTab === item.tab ? -2 : 0
        }} transition={{
          type: 'spring',
          stiffness: 340,
          damping: 22
        }}>
              <item.icon size={21} fill={activeTab === item.tab ? 'currentColor' : 'none'} strokeWidth={activeTab === item.tab ? 1.5 : 1.8} />
            </motion.div>
            <span className="text-[9px] font-semibold tracking-wide" style={{
          fontFamily: SANS
        }}>{item.label}</span>
            {activeTab === item.tab && <motion.div className="absolute -top-3 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full" layoutId="adminNavDot" style={{
          background: C.gold
        }} transition={{
          type: 'spring',
          stiffness: 380,
          damping: 28
        }} />}
          </motion.button>)}
      </motion.nav>
    </motion.div>
  </AppContext.Provider>;
};