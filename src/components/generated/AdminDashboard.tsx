import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AppContext, type AppContextValue } from '../../contexts/AppContext';
import { Building2, Users, Wrench, ChevronRight, Bell, Search, TrendingUp, AlertCircle, CheckCircle2, Clock, User, Phone, Mail, MapPin, Star, Shield, Filter, Plus, X, Home, BarChart3, Settings, LogOut, Activity, Calendar, CreditCard, Menu, Eye, MessageSquare, FileText, Moon, Sun, Zap, Droplets, Package, Camera, Edit2, Ban, RefreshCw, ArrowUpRight, ArrowDownRight, Hash, Key, UserCheck, DollarSign, FileSignature, Gavel, Info, Send, ChevronDown, BookOpen, AlertTriangle, ReceiptText, Handshake, PhoneCall } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../lib/utils';
import { goldGrad, SERIF, SANS, NUM } from '../../lib/tokens';
import { Badge, Divider, GoldBtn } from '../ui/SharedPrimitives';

// ─── TYPES ────────────────────────────────────────────────────────────────────
type AdminTab = 'overview' | 'tenants' | 'maintenance' | 'team';
type AdminModal = 'tenant-detail' | 'tenant-lease' | 'tenant-payments' | 'tenant-communication' | 'team-detail' | 'maintenance-detail' | 'notifications' | 'add-tenant' | 'add-team' | 'filters' | 'property-breakdown' | 'message-team' | 'assign-task' | 'assign-request' | 'tenant-guidelines' | null;
interface Tenant {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  unit: string;
  property: string;
  leaseStart: string;
  leaseEnd: string;
  monthlyRent: string;
  status: 'Current' | 'Late' | 'Delinquent' | 'Vacating';
  paymentHistory: number;
  openRequests: number;
  moveInDate: string;
  balance: string;
  balancePositive: boolean;
  emergencyContact: string;
  emergencyPhone: string;
  notes: string;
}
interface LeaseAgreement {
  id: string;
  tenantId: string;
  tenantName: string;
  unit: string;
  property: string;
  startDate: string;
  endDate: string;
  monthlyRent: string;
  securityDeposit: string;
  status: 'Active' | 'Expiring Soon' | 'Expired' | 'Pending';
  renewalOffered: boolean;
}
interface PaymentRecord {
  id: string;
  tenantId: string;
  tenantName: string;
  amount: string;
  dueDate: string;
  paidDate: string | null;
  status: 'Paid' | 'Pending' | 'Overdue' | 'Partial';
  type: 'Rent' | 'Deposit' | 'Maintenance Fee' | 'Late Fee';
  month: string;
}
interface TeamMember {
  id: string;
  name: string;
  role: string;
  email: string;
  phone: string;
  avatar: string;
  department: string;
  status: 'On Duty' | 'Off Duty' | 'On Leave';
  assignedTasks: number;
  completedTasks: number;
  rating: number;
  joinDate: string;
  specialty: string;
}
interface MaintenanceRequest {
  id: string;
  title: string;
  category: 'Electrical' | 'Plumbing' | 'General' | 'HVAC' | 'Security';
  priority: 'High' | 'Medium' | 'Low';
  status: 'Open' | 'In Progress' | 'Resolved' | 'Escalated';
  tenant: string;
  unit: string;
  property: string;
  assignedTo: string;
  submittedDate: string;
  dueDate: string;
  description: string;
}
interface AdminNotification {
  id: string;
  title: string;
  description: string;
  time: string;
  type: 'alert' | 'payment' | 'maintenance' | 'team' | 'tenant';
  read: boolean;
}
interface KpiCard {
  id: string;
  label: string;
  value: string;
  sub: string;
  trend: number;
  trendUp: boolean;
  icon: React.ReactNode;
  bg: string;
  color: string;
  border: string;
}

// ─── THEME PALETTES ───────────────────────────────────────────────────────────
const LIGHT = {
  bg: '#FAF7F4',
  card: '#FFFFFF',
  elevated: '#F5EDD8',
  border: 'rgba(180,100,40,0.30)',
  borderLight: 'rgba(180,100,40,0.18)',
  gold: '#B46428',
  goldLight: '#D4842E',
  goldBg: 'rgba(180,100,40,0.10)',
  goldBorder: 'rgba(180,100,40,0.30)',
  sienna: '#8B6914',
  umber: '#2C1810',
  espresso: '#1A0E09',
  white: '#FFFFFF',
  roseText: '#9B4F4F',
  roseBg: '#FDF0EF',
  roseBorder: '#EECACA',
  skyText: '#3A6B8A',
  skyBg: '#EFF6FB',
  skyBorder: '#C2DAE8',
  violetText: '#6B4F8A',
  violetBg: '#F4F0FB',
  violetBorder: '#D4C5E8',
  emeraldText: '#2D6B57',
  emeraldBg: '#EEF8F4',
  emeraldBorder: '#B8DECE',
  amberText: '#8B6914',
  amberBg: '#FAF7F4',
  amberBorder: 'rgba(180,100,40,0.30)',
  orangeText: '#B46428',
  orangeBg: '#FAF0E8',
  orangeBorder: 'rgba(180,100,40,0.28)',
  heroGrad: 'linear-gradient(145deg, #F5EDD8 0%, #FAF0E0 55%, #F0E4CA 100%)',
  cardShadow: '0 2px 16px rgba(44,24,16,0.10), 0 1px 3px rgba(44,24,16,0.06)',
  navBg: '#2C1810',
  headerBg: 'rgba(255,255,255,0.97)',
  overlayBg: 'rgba(26,14,9,0.55)'
};
const DARK = {
  bg: '#1A0E09',
  card: '#2C1810',
  elevated: '#3A1E0C',
  border: 'rgba(180,100,40,0.35)',
  borderLight: 'rgba(180,100,40,0.20)',
  gold: '#D4842E',
  goldLight: '#E8A050',
  goldBg: 'rgba(180,100,40,0.14)',
  goldBorder: 'rgba(180,100,40,0.38)',
  sienna: '#8B6914',
  umber: '#D4842E',
  espresso: '#FFFFFF',
  white: '#2C1810',
  roseText: '#E07878',
  roseBg: '#3D1A1A',
  roseBorder: '#6B2E2E',
  skyText: '#6AAED4',
  skyBg: '#12253A',
  skyBorder: '#264860',
  violetText: '#A888D4',
  violetBg: '#221430',
  violetBorder: '#3E2458',
  emeraldText: '#5AB892',
  emeraldBg: '#0E2820',
  emeraldBorder: '#1E5038',
  amberText: '#D4842E',
  amberBg: '#2C1810',
  amberBorder: 'rgba(180,100,40,0.40)',
  orangeText: '#D4842E',
  orangeBg: '#2C1810',
  orangeBorder: 'rgba(180,100,40,0.35)',
  heroGrad: 'linear-gradient(145deg, #2C1810 0%, #3A1E0C 55%, #2C1810 100%)',
  cardShadow: '0 2px 16px rgba(0,0,0,0.45), 0 1px 3px rgba(0,0,0,0.30)',
  navBg: '#1A0E09',
  headerBg: 'rgba(26,14,9,0.97)',
  overlayBg: 'rgba(0,0,0,0.72)'
};
// Typography tokens + goldGrad imported from src/lib/tokens.ts (action 03)

// ─── MOCK DATA ────────────────────────────────────────────────────────────────
const TENANTS: Tenant[] = [{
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
const LEASE_AGREEMENTS: LeaseAgreement[] = [{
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
const PAYMENT_RECORDS: PaymentRecord[] = [{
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
const TEAM_MEMBERS: TeamMember[] = [{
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
const MAINTENANCE_REQUESTS: MaintenanceRequest[] = [{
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
const ADMIN_NOTIFICATIONS: AdminNotification[] = [{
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
const TENANT_GUIDELINES = [{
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
const PROPERTY_BREAKDOWN = [{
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
const fadeUp = {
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
const fadeIn = {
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
const scaleIn = {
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
const slideInLeft = {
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
  const [assignedTechName, setAssignedTechName] = useState('');
  const [requestAssigned, setRequestAssigned] = useState(false);
  const unreadCount = ADMIN_NOTIFICATIONS.filter(n => !n.read).length;
  const [messageText, setMessageText] = useState('');
  const [messageSent, setMessageSent] = useState(false);
  const [taskTitle, setTaskTitle] = useState('');
  const [taskDesc, setTaskDesc] = useState('');
  const [taskDue, setTaskDue] = useState('');
  const [taskPriority, setTaskPriority] = useState('Medium');
  const [taskAssigned, setTaskAssigned] = useState(false);
  const [tenantMsgText, setTenantMsgText] = useState('');
  const [tenantMsgSent, setTenantMsgSent] = useState(false);
  const [expandedGuideline, setExpandedGuideline] = useState<string | null>('tg-1');
  const cardStyle: React.CSSProperties = {
    background: C.card,
    border: `1px solid ${C.border}`,
    boxShadow: C.cardShadow,
    transition: 'background 0.4s, border-color 0.4s, box-shadow 0.4s'
  };
  const openModal = useCallback((modal: AdminModal | string | null) => {
    setIsMenuOpen(false);
    setActiveModal(modal as AdminModal);
  }, []);
  const closeModal = useCallback(() => {
    setActiveModal(null);
    setSelectedTenant(null);
    setSelectedTeamMember(null);
    setSelectedRequest(null);
    setRequestAssigned(false);
    setAssignedTechName('');
  }, []);
  const tenantStatusStyle = (status: Tenant['status']) => {
    if (status === 'Current') return {
      bg: C.emeraldBg,
      color: C.emeraldText,
      border: C.emeraldBorder
    };
    if (status === 'Late') return {
      bg: C.amberBg,
      color: C.amberText,
      border: C.amberBorder
    };
    if (status === 'Vacating') return {
      bg: C.skyBg,
      color: C.skyText,
      border: C.skyBorder
    };
    return {
      bg: C.roseBg,
      color: C.roseText,
      border: C.roseBorder
    };
  };
  const leaseStatusStyle = (status: LeaseAgreement['status']) => {
    if (status === 'Active') return {
      bg: C.emeraldBg,
      color: C.emeraldText,
      border: C.emeraldBorder
    };
    if (status === 'Expiring Soon') return {
      bg: C.amberBg,
      color: C.amberText,
      border: C.amberBorder
    };
    if (status === 'Expired') return {
      bg: C.roseBg,
      color: C.roseText,
      border: C.roseBorder
    };
    return {
      bg: C.skyBg,
      color: C.skyText,
      border: C.skyBorder
    };
  };
  const paymentStatusStyle = (status: PaymentRecord['status']) => {
    if (status === 'Paid') return {
      bg: C.emeraldBg,
      color: C.emeraldText,
      border: C.emeraldBorder
    };
    if (status === 'Pending') return {
      bg: C.amberBg,
      color: C.amberText,
      border: C.amberBorder
    };
    if (status === 'Overdue') return {
      bg: C.roseBg,
      color: C.roseText,
      border: C.roseBorder
    };
    return {
      bg: C.skyBg,
      color: C.skyText,
      border: C.skyBorder
    };
  };
  const teamStatusStyle = (status: TeamMember['status']) => {
    if (status === 'On Duty') return {
      bg: C.emeraldBg,
      color: C.emeraldText,
      border: C.emeraldBorder
    };
    if (status === 'Off Duty') return {
      bg: C.amberBg,
      color: C.amberText,
      border: C.amberBorder
    };
    return {
      bg: C.skyBg,
      color: C.skyText,
      border: C.skyBorder
    };
  };
  const priorityStyle = (priority: MaintenanceRequest['priority']) => {
    if (priority === 'High') return {
      bg: C.roseBg,
      color: C.roseText,
      border: C.roseBorder
    };
    if (priority === 'Medium') return {
      bg: C.amberBg,
      color: C.amberText,
      border: C.amberBorder
    };
    return {
      bg: C.skyBg,
      color: C.skyText,
      border: C.skyBorder
    };
  };
  const requestStatusStyle = (status: MaintenanceRequest['status']) => {
    if (status === 'Resolved') return {
      bg: C.emeraldBg,
      color: C.emeraldText,
      border: C.emeraldBorder
    };
    if (status === 'In Progress') return {
      bg: C.skyBg,
      color: C.skyText,
      border: C.skyBorder
    };
    if (status === 'Escalated') return {
      bg: C.roseBg,
      color: C.roseText,
      border: C.roseBorder
    };
    return {
      bg: C.amberBg,
      color: C.amberText,
      border: C.amberBorder
    };
  };
  const categoryIcon = (cat: MaintenanceRequest['category']) => {
    if (cat === 'Electrical') return <Zap size={15} />;
    if (cat === 'Plumbing') return <Droplets size={15} />;
    if (cat === 'HVAC') return <RefreshCw size={15} />;
    if (cat === 'Security') return <Shield size={15} />;
    return <Wrench size={15} />;
  };
  const KPI_CARDS: KpiCard[] = [{
    id: 'kpi-1',
    label: 'Total Tenants',
    value: `${TENANTS.length}`,
    sub: '5 properties',
    trend: 3.4,
    trendUp: true,
    icon: <Users size={16} />,
    bg: C.goldBg,
    color: C.gold,
    border: C.goldBorder
  }, {
    id: 'kpi-2',
    label: 'Occupancy Rate',
    value: '94.8%',
    sub: '145 of 153 units',
    trend: 1.2,
    trendUp: true,
    icon: <Building2 size={16} />,
    bg: C.emeraldBg,
    color: C.emeraldText,
    border: C.emeraldBorder
  }, {
    id: 'kpi-3',
    label: 'Overdue Rent',
    value: 'AED 17.5k',
    sub: '2 tenants',
    trend: 18.4,
    trendUp: false,
    icon: <AlertCircle size={16} />,
    bg: C.roseBg,
    color: C.roseText,
    border: C.roseBorder
  }, {
    id: 'kpi-4',
    label: 'Leases Expiring',
    value: '3',
    sub: 'Within 90 days',
    trend: 0,
    trendUp: false,
    icon: <FileSignature size={16} />,
    bg: C.amberBg,
    color: C.amberText,
    border: C.amberBorder
  }];

  // ─── SHARED SUB-COMPONENTS ────────────────────────────────────────────────
  // Divider, Badge, GoldBtn moved to src/components/ui/SharedPrimitives.tsx
  // (action 03). BottomSheet stays inline until action 05 introduces the
  // AppContext that lets it read C + isDark without prop-drilling.
  const BottomSheet = ({
    open,
    onClose,
    title,
    children
  }: {
    open: boolean;
    onClose: () => void;
    title: string;
    children: React.ReactNode;
  }) => <AnimatePresence>
      {open && <div className="fixed inset-0 z-50 flex items-end justify-center max-w-md mx-auto">
          <motion.div initial={{
        opacity: 0
      }} animate={{
        opacity: 1
      }} exit={{
        opacity: 0
      }} onClick={onClose} className="absolute inset-0 backdrop-blur-sm" style={{
        background: C.overlayBg
      }} />
          <motion.div initial={{
        y: '100%'
      }} animate={{
        y: 0
      }} exit={{
        y: '100%'
      }} transition={{
        type: 'spring',
        damping: 32,
        stiffness: 300
      }} className="relative w-full rounded-t-3xl max-h-[92vh] flex flex-col overflow-hidden" style={{
        background: C.bg,
        borderTop: `1px solid ${C.border}`,
        boxShadow: isDark ? '0 -8px 40px rgba(0,0,0,0.5)' : '0 -8px 40px rgba(44,36,32,0.12)',
        transition: 'background 0.4s'
      }}>
            <div className="flex justify-center pt-3 pb-1 flex-shrink-0">
              <div className="w-10 h-1 rounded-full" style={{
            background: C.border
          }} />
            </div>
            <div className="flex items-center justify-between px-6 pt-3 pb-4 flex-shrink-0" style={{
          borderBottom: `1px solid ${C.borderLight}`
        }}>
              <h2 className="text-lg font-semibold" style={{
            fontFamily: SERIF,
            color: C.espresso,
            letterSpacing: '-0.01em'
          }}>{title}</h2>
              <button aria-label="Close" onClick={onClose} className="p-2 rounded-full" style={{
            background: C.elevated,
            color: C.umber
          }}>
                <X size={16} />
              </button>
            </div>
            <div className="overflow-y-auto flex-1">{children}</div>
          </motion.div>
        </div>}
    </AnimatePresence>;

  // ─── OVERVIEW TAB ─────────────────────────────────────────────────────────
  const renderOverview = () => {
    const activityFeed = [{
      id: 'af-1',
      text: 'Rent received from Ana Reyes — Villa 3',
      time: '10 min ago',
      icon: <CreditCard size={13} />,
      color: C.emeraldText,
      bg: C.emeraldBg
    }, {
      id: 'af-2',
      text: 'HVAC request escalated – Unit 402 (Sarah Jenkins)',
      time: '25 min ago',
      icon: <AlertCircle size={13} />,
      color: C.roseText,
      bg: C.roseBg
    }, {
      id: 'af-3',
      text: 'New maintenance ticket from Tom Bradley',
      time: '1h ago',
      icon: <Wrench size={13} />,
      color: C.skyText,
      bg: C.skyBg
    }, {
      id: 'af-4',
      text: 'Lease renewal offered to Sarah Jenkins',
      time: '2h ago',
      icon: <FileText size={13} />,
      color: C.amberText,
      bg: C.amberBg
    }, {
      id: 'af-5',
      text: 'Move-out notice received from Elena Vasquez',
      time: '4h ago',
      icon: <User size={13} />,
      color: C.violetText,
      bg: C.violetBg
    }];
    return <motion.div key="overview" variants={fadeIn} initial="hidden" animate="visible" exit="exit" className="space-y-5 pb-28">
        {/* Welcome */}
        <section className="px-5 pt-6">
          <motion.div initial={{
          opacity: 0,
          y: 12
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.4,
          ease: [0.22, 1, 0.36, 1]
        }}>
            <p className="text-[10px] font-semibold tracking-[0.22em] uppercase mb-0.5" style={{
            color: C.gold,
            fontFamily: SANS
          }}>Admin Dashboard</p>
            <h1 className="text-[26px] font-bold leading-tight" style={{
            fontFamily: SERIF,
            color: C.espresso,
            letterSpacing: '-0.01em',
            transition: 'color 0.4s'
          }}>Good Morning, Admin</h1>
            <p className="text-xs mt-0.5" style={{
            color: C.sienna,
            fontFamily: SANS
          }}>
              <span>Monday, Oct 27, 2023</span><span> · </span><span>Skyline Heights Group</span>
            </p>
          </motion.div>
        </section>

        {/* KPI Cards */}
        <section className="px-5">
          <div className="grid grid-cols-2 gap-3">
            {KPI_CARDS.map((kpi, i) => <motion.button key={kpi.id} custom={i} variants={scaleIn} initial="hidden" animate="visible" className="rounded-2xl p-4 border text-left w-full" style={{
            background: kpi.bg,
            borderColor: kpi.border,
            transition: 'background 0.4s'
          }} whileTap={{
            scale: 0.96
          }} onClick={() => {
            if (kpi.id === 'kpi-1') setActiveTab('tenants');else if (kpi.id === 'kpi-2') openModal('property-breakdown');else if (kpi.id === 'kpi-3') {
              setFilterStatus('Delinquent');
              setActiveTab('tenants');
            } else if (kpi.id === 'kpi-4') openModal('tenant-lease');
          }}>
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 rounded-xl" style={{
                background: isDark ? `${kpi.color}15` : C.card,
                color: kpi.color
              }}>{kpi.icon}</div>
                  <div className={cn('flex items-center gap-1 text-[10px] font-semibold')} style={{
                color: kpi.trendUp ? C.emeraldText : C.roseText
              }}>
                    {kpi.trendUp ? <ArrowUpRight size={11} /> : <ArrowDownRight size={11} />}
                    <span style={{
                  fontFamily: NUM
                }}>{kpi.trend}%</span>
                  </div>
                </div>
                <p className="text-xl font-bold leading-none mb-0.5" style={{
              fontFamily: NUM,
              color: kpi.color
            }}>{kpi.value}</p>
                <p className="text-[10px] font-semibold mt-1" style={{
              color: kpi.color,
              fontFamily: SANS,
              opacity: 0.85
            }}>{kpi.label}</p>
                <p className="text-[9px] mt-0.5" style={{
              color: kpi.color,
              fontFamily: SANS,
              opacity: 0.6
            }}>{kpi.sub}</p>
                <div className="flex items-center gap-1 mt-2 pt-2" style={{
              borderTop: `1px solid ${kpi.border}`
            }}>
                  <span className="text-[9px] font-semibold" style={{
                color: kpi.color,
                fontFamily: SANS,
                opacity: 0.7
              }}>Tap to view</span>
                  <ChevronRight size={9} style={{
                color: kpi.color,
                opacity: 0.7
              }} />
                </div>
              </motion.button>)}
          </div>
        </section>

        {/* Payment Overview */}
        <section className="px-5">
          <motion.button onClick={() => openModal('tenant-payments')} custom={0} variants={fadeUp} initial="hidden" animate="visible" className="w-full rounded-3xl p-5 relative overflow-hidden text-left" style={{
          background: C.heroGrad,
          border: `1px solid ${C.goldBorder}`,
          boxShadow: isDark ? '0 -8px 40px rgba(0,0,0,0.5)' : '0 -8px 40px rgba(184,146,74,0.12)',
          transition: 'background 0.4s'
        }}>
            <div className="absolute top-0 left-8 right-8 h-px" style={{
            background: 'linear-gradient(90deg, transparent, rgba(212,175,106,0.4), transparent)'
          }} />
            <div className="absolute -top-10 -right-10 w-36 h-36 rounded-full" style={{
            background: 'radial-gradient(circle, rgba(212,175,106,0.10) 0%, transparent 70%)'
          }} />
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-0.5" style={{
                  color: C.umber,
                  fontFamily: SANS
                }}>Monthly Rent Collections</p>
                  <p className="text-[10px] font-medium" style={{
                  color: C.gold,
                  fontFamily: SANS
                }}>November 2023</p>
                </div>
                <div className="p-2.5 rounded-xl" style={{
                background: 'rgba(212,175,106,0.1)',
                border: '1px solid rgba(212,175,106,0.2)'
              }}>
                  <TrendingUp size={17} style={{
                  color: C.gold
                }} />
                </div>
              </div>
              <p className="text-4xl font-bold mb-1" style={{
              fontFamily: NUM,
              color: C.espresso,
              transition: 'color 0.4s'
            }}>
                AED 17,300<span className="text-xl font-medium" style={{
                color: C.umber
              }}>.00</span>
              </p>
              <div className="flex items-center gap-2 mb-4">
                <span className="flex items-center gap-1 text-xs font-semibold" style={{
                color: C.emeraldText,
                fontFamily: NUM
              }}>
                  <ArrowUpRight size={12} /><span>4 of 6 collected</span>
                </span>
                <span style={{
                color: C.sienna
              }}>·</span>
                <span className="text-xs" style={{
                color: C.roseText,
                fontFamily: SANS
              }}>AED 17.5k overdue</span>
              </div>
              <div className="flex items-end gap-1.5 h-8">
                {[72, 80, 68, 88, 76, 94, 82].map((h, i) => <div key={`bar-${i}`} className="flex-1 rounded-sm" style={{
                height: `${h}%`,
                background: i === 6 ? goldGrad : `rgba(184,146,74,${isDark ? 0.25 : 0.2})`,
                transition: 'background 0.4s'
              }} />)}
              </div>
              <div className="flex justify-between mt-2">
                {['May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'].map(m => <span key={m} className="text-[8px] font-medium" style={{
                color: C.sienna,
                fontFamily: SANS
              }}>{m}</span>)}
              </div>
              <div className="flex items-center justify-end mt-3 gap-1.5" style={{
              color: C.gold
            }}>
                <span className="text-[11px] font-semibold" style={{
                fontFamily: SANS
              }}>View All Payments</span>
                <ChevronRight size={12} />
              </div>
            </div>
          </motion.button>
        </section>

        {/* Quick Actions */}
        <section className="px-5">
          <p className="text-[10px] font-semibold tracking-[0.25em] uppercase mb-3" style={{
          color: C.sienna,
          fontFamily: SANS
        }}>Quick Actions</p>
          <div className="grid grid-cols-4 gap-2">
            {[{
            id: 'qa-1',
            icon: <Plus size={18} />,
            label: 'Add Tenant',
            bg: C.goldBg,
            color: C.gold,
            border: C.goldBorder,
            action: () => openModal('add-tenant')
          }, {
            id: 'qa-2',
            icon: <FileSignature size={18} />,
            label: 'Leases',
            bg: C.skyBg,
            color: C.skyText,
            border: C.skyBorder,
            action: () => openModal('tenant-lease')
          }, {
            id: 'qa-3',
            icon: <Activity size={18} />,
            label: 'Requests',
            bg: C.roseBg,
            color: C.roseText,
            border: C.roseBorder,
            action: () => setActiveTab('maintenance')
          }, {
            id: 'qa-4',
            icon: <BookOpen size={18} />,
            label: 'Guidelines',
            bg: C.violetBg,
            color: C.violetText,
            border: C.violetBorder,
            action: () => openModal('tenant-guidelines')
          }].map((a, i) => <motion.button key={a.id} custom={i} variants={scaleIn} initial="hidden" animate="visible" onClick={a.action} className="flex flex-col items-center gap-2" whileTap={{
            scale: 0.88
          }}>
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center" style={{
              background: a.bg,
              border: `1px solid ${a.border}`,
              color: a.color,
              transition: 'background 0.4s'
            }}>{a.icon}</div>
                <span className="text-[10px] font-medium" style={{
              color: C.umber,
              fontFamily: SANS
            }}>{a.label}</span>
              </motion.button>)}
          </div>
        </section>

        {/* Escalated Requests */}
        <section className="px-5">
          <div className="flex items-center justify-between mb-3">
            <p className="text-[10px] font-semibold tracking-[0.25em] uppercase" style={{
            color: C.sienna,
            fontFamily: SANS
          }}>Needs Attention</p>
            <motion.button onClick={() => setActiveTab('maintenance')} className="text-[11px] font-semibold flex items-center gap-1" style={{
            color: C.gold,
            fontFamily: SANS
          }} whileTap={{
            scale: 0.93
          }}>
              <span>View All</span><ChevronRight size={11} />
            </motion.button>
          </div>
          <div className="space-y-2.5">
            {MAINTENANCE_REQUESTS.filter(r => r.status === 'Escalated' || r.status === 'In Progress').map((req, i) => {
            const ps = priorityStyle(req.priority);
            const rs = requestStatusStyle(req.status);
            return <motion.button key={req.id} custom={i} variants={fadeUp} initial="hidden" animate="visible" onClick={() => {
              setSelectedRequest(req);
              openModal('maintenance-detail');
            }} className="w-full text-left rounded-2xl p-4" style={cardStyle} whileTap={{
              scale: 0.99
            }}>
                  <div className="flex items-start gap-3">
                    <div className="p-2.5 rounded-xl flex-shrink-0" style={{
                  background: ps.bg,
                  color: ps.color,
                  border: `1px solid ${ps.border}`
                }}>{categoryIcon(req.category)}</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <p className="text-sm font-semibold leading-snug" style={{
                      color: C.espresso,
                      fontFamily: SERIF,
                      transition: 'color 0.4s'
                    }}>{req.title}</p>
                        <Badge bg={rs.bg} color={rs.color} border={rs.border}>{req.status}</Badge>
                      </div>
                      <p className="text-xs" style={{
                    color: C.sienna,
                    fontFamily: SANS
                  }}>
                        <span>{req.unit}</span><span> · </span><span>{req.property}</span>
                      </p>
                      <div className="flex items-center justify-between mt-2.5 pt-2" style={{
                    borderTop: `1px solid ${C.borderLight}`
                  }}>
                        <div className="flex items-center gap-1.5" style={{
                      color: C.sienna
                    }}>
                          <User size={10} />
                          <span className="text-[10px]" style={{
                        fontFamily: SANS
                      }}>{req.tenant}</span>
                        </div>
                        <div className="flex items-center gap-1" style={{
                      color: C.roseText
                    }}>
                          <Clock size={10} />
                          <span className="text-[10px] font-semibold" style={{
                        fontFamily: SANS
                      }}>Due {req.dueDate}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.button>;
          })}
          </div>
        </section>

        {/* Activity Feed */}
        <section className="px-5">
          <p className="text-[10px] font-semibold tracking-[0.25em] uppercase mb-3" style={{
          color: C.sienna,
          fontFamily: SANS
        }}>Recent Activity</p>
          <div className="rounded-2xl overflow-hidden" style={cardStyle}>
            {activityFeed.map((item, i) => <div key={item.id} className="flex items-center gap-3 px-4 py-3.5" style={{
            borderBottom: i < activityFeed.length - 1 ? `1px solid ${C.borderLight}` : 'none'
          }}>
                <div className="p-2 rounded-xl flex-shrink-0" style={{
              background: item.bg,
              color: item.color
            }}>{item.icon}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium leading-snug" style={{
                color: C.umber,
                fontFamily: SANS
              }}>{item.text}</p>
                </div>
                <span className="text-[9px] font-medium flex-shrink-0" style={{
              color: C.sienna,
              fontFamily: SANS
            }}>{item.time}</span>
              </div>)}
          </div>
        </section>
      </motion.div>;
  };

  // ─── TENANTS TAB ─────────────────────────────────────────────────────────
  const renderTenants = () => {
    const filtered = TENANTS.filter(t => (filterStatus === 'All' || t.status === filterStatus) && (filterProperty === 'All' || t.property === filterProperty) && (t.name.toLowerCase().includes(searchQuery.toLowerCase()) || t.unit.toLowerCase().includes(searchQuery.toLowerCase()) || t.property.toLowerCase().includes(searchQuery.toLowerCase())));
    const PROPERTY_NAMES = ['All', ...Array.from(new Set(TENANTS.map(t => t.property)))];
    const tenantStats = [{
      id: 'ts-1',
      label: 'Total',
      value: `${TENANTS.length}`,
      color: C.gold,
      bg: C.goldBg,
      border: C.goldBorder
    }, {
      id: 'ts-2',
      label: 'Current',
      value: `${TENANTS.filter(t => t.status === 'Current').length}`,
      color: C.emeraldText,
      bg: C.emeraldBg,
      border: C.emeraldBorder
    }, {
      id: 'ts-3',
      label: 'Issues',
      value: `${TENANTS.filter(t => t.status === 'Late' || t.status === 'Delinquent').length}`,
      color: C.roseText,
      bg: C.roseBg,
      border: C.roseBorder
    }];
    return <motion.div key="tenants" variants={fadeIn} initial="hidden" animate="visible" exit="exit" className="pb-28">
        <div className="px-5 pt-6 pb-4">
          <h2 className="text-[26px] font-bold mb-1" style={{
          fontFamily: SERIF,
          color: C.espresso,
          letterSpacing: '-0.01em',
          transition: 'color 0.4s'
        }}>Tenants</h2>
          <p className="text-xs" style={{
          color: C.sienna,
          fontFamily: SANS
        }}>Manage all residents and lease holders</p>
          <div className="grid grid-cols-3 gap-2.5 mt-4">
            {tenantStats.map((s, i) => <motion.div key={s.id} custom={i} variants={scaleIn} initial="hidden" animate="visible" className="rounded-2xl p-3 text-center border" style={{
            background: s.bg,
            borderColor: s.border,
            transition: 'background 0.4s'
          }}>
                <p className="text-2xl font-bold" style={{
              fontFamily: NUM,
              color: s.color
            }}>{s.value}</p>
                <p className="text-[10px] font-semibold mt-0.5" style={{
              color: s.color,
              fontFamily: SANS,
              opacity: 0.8
            }}>{s.label}</p>
              </motion.div>)}
          </div>

          {/* Tenant section sub-tabs */}
          <div className="flex gap-2 mt-4 overflow-x-auto pb-1">
            {[{
            id: 'stab-1',
            label: 'Directory',
            action: () => {}
          }, {
            id: 'stab-2',
            label: 'Leases',
            action: () => openModal('tenant-lease')
          }, {
            id: 'stab-3',
            label: 'Payments',
            action: () => openModal('tenant-payments')
          }, {
            id: 'stab-4',
            label: 'Guidelines',
            action: () => openModal('tenant-guidelines')
          }].map((tab, i) => <button key={tab.id} onClick={tab.action} className="flex-shrink-0 px-3.5 py-1.5 rounded-full text-[11px] font-semibold" style={i === 0 ? {
            background: goldGrad,
            color: '#FAF7F2',
            fontFamily: SANS
          } : {
            background: C.card,
            color: C.umber,
            border: `1px solid ${C.border}`,
            fontFamily: SANS,
            transition: 'background 0.4s'
          }}>
                {tab.label}
              </button>)}
          </div>

          {/* Property filter pills */}
          <div className="mt-3">
            <div className="flex items-center gap-2 mb-2">
              <Building2 size={10} style={{
              color: C.sienna
            }} />
              <p className="text-[9px] font-semibold tracking-[0.22em] uppercase" style={{
              color: C.sienna,
              fontFamily: SANS
            }}>Filter by Property</p>
              {filterProperty !== 'All' && <motion.button initial={{
              opacity: 0,
              scale: 0.8
            }} animate={{
              opacity: 1,
              scale: 1
            }} onClick={() => setFilterProperty('All')} className="ml-auto flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-semibold" style={{
              background: C.goldBg,
              color: C.gold,
              border: `1px solid ${C.goldBorder}`,
              fontFamily: SANS
            }}>
                <X size={8} /><span>Clear</span>
              </motion.button>}
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1" style={{
            scrollbarWidth: 'none'
          }}>
              {PROPERTY_NAMES.map(prop => {
              const isActive = filterProperty === prop;
              const count = prop === 'All' ? TENANTS.length : TENANTS.filter(t => t.property === prop).length;
              return <motion.button key={prop} onClick={() => setFilterProperty(prop)} whileTap={{
                scale: 0.93
              }} className="flex-shrink-0 flex items-center gap-1.5 pl-3 pr-2.5 py-2 rounded-xl text-[11px] font-semibold" style={isActive ? {
                background: goldGrad,
                color: '#FAF7F2',
                fontFamily: SANS,
                boxShadow: '0 2px 8px rgba(180,100,40,0.25)'
              } : {
                background: C.card,
                color: C.umber,
                border: `1px solid ${C.border}`,
                fontFamily: SANS,
                transition: 'background 0.3s'
              }}>
                  <span>{prop === 'All' ? 'All Properties' : prop}</span>
                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full" style={{
                  background: isActive ? 'rgba(255,255,255,0.2)' : C.goldBg,
                  color: isActive ? '#FAF7F2' : C.gold,
                  fontFamily: SANS
                }}>{count}</span>
                </motion.button>;
            })}
            </div>
          </div>

          <div className="flex gap-2 mt-3">
            <div className="flex-1 flex items-center gap-2 px-3.5 py-3 rounded-xl" style={{
            background: C.card,
            border: `1px solid ${C.border}`,
            transition: 'background 0.4s'
          }}>
              <Search size={14} style={{
              color: C.sienna
            }} />
              <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Search tenants, units…" className="flex-1 text-sm bg-transparent outline-none" style={{
              color: C.espresso,
              fontFamily: SANS
            }} />
            </div>
            <motion.button aria-label="Filter" onClick={() => openModal('filters')} whileTap={{
            scale: 0.9
          }} className="p-3 rounded-xl flex items-center justify-center" style={{
            background: filterStatus !== 'All' || filterProperty !== 'All' ? C.goldBg : C.card,
            border: `1px solid ${filterStatus !== 'All' || filterProperty !== 'All' ? C.goldBorder : C.border}`,
            color: filterStatus !== 'All' || filterProperty !== 'All' ? C.gold : C.sienna,
            transition: 'background 0.4s'
          }}>
              <Filter size={16} />
            </motion.button>
            <motion.button aria-label="Add tenant" onClick={() => openModal('add-tenant')} whileTap={{
            scale: 0.9
          }} className="p-3 rounded-xl" style={{
            background: goldGrad,
            color: '#FAF7F2'
          }}>
              <Plus size={16} />
            </motion.button>
          </div>
        </div>

        <div className="px-5 space-y-3">
          {filtered.map((tenant, i) => {
          const ss = tenantStatusStyle(tenant.status);
          return <motion.button key={tenant.id} custom={i} variants={fadeUp} initial="hidden" animate="visible" onClick={() => {
            setSelectedTenant(tenant);
            openModal('tenant-detail');
          }} className="w-full text-left rounded-2xl p-4" style={cardStyle} whileTap={{
            scale: 0.99
          }}>
                <div className="flex items-start gap-3.5">
                  <div className="relative flex-shrink-0">
                    <div className="w-11 h-11 rounded-2xl overflow-hidden" style={{
                  border: `1.5px solid ${C.border}`
                }}>
                      <img src={tenant.avatar} alt={`${tenant.name} avatar`} className="w-full h-full" />
                    </div>
                    <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2" style={{
                  background: tenant.status === 'Current' ? C.emeraldText : tenant.status === 'Late' ? C.amberText : tenant.status === 'Vacating' ? C.skyText : C.roseText,
                  borderColor: C.card
                }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-semibold text-sm leading-snug" style={{
                      color: C.espresso,
                      fontFamily: SERIF,
                      transition: 'color 0.4s'
                    }}>{tenant.name}</p>
                        <p className="text-[11px] truncate" style={{
                      color: C.sienna,
                      fontFamily: SANS
                    }}>
                          <span>{tenant.unit}</span><span> · </span><span>{tenant.property}</span>
                        </p>
                      </div>
                      <Badge bg={ss.bg} color={ss.color} border={ss.border}>{tenant.status}</Badge>
                    </div>
                    <div className="flex items-center gap-3 mt-2.5 pt-2.5" style={{
                  borderTop: `1px solid ${C.borderLight}`
                }}>
                      <div className="flex items-center gap-1.5">
                        <div className="p-1 rounded-lg" style={{
                      background: C.goldBg
                    }}><DollarSign size={10} style={{
                        color: C.gold
                      }} /></div>
                        <span className="text-xs font-bold" style={{
                      color: C.gold,
                      fontFamily: NUM,
                      transition: 'color 0.4s'
                    }}>{tenant.monthlyRent}</span>
                        <span className="text-[10px]" style={{
                      color: C.sienna,
                      fontFamily: SANS
                    }}>/mo</span>
                      </div>
                      <div className="w-px h-3" style={{
                    background: C.border
                  }} />
                      <div className="flex items-center gap-1">
                        <Clock size={9} style={{
                      color: C.sienna
                    }} />
                        <span className="text-[10px]" style={{
                      color: C.sienna,
                      fontFamily: SANS
                    }}>Until {tenant.leaseEnd}</span>
                      </div>
                      {!tenant.balancePositive && <div className="ml-auto flex items-center gap-1 px-2 py-0.5 rounded-full" style={{
                    background: C.roseBg,
                    border: `1px solid ${C.roseBorder}`
                  }}>
                          <AlertCircle size={9} style={{
                      color: C.roseText
                    }} />
                          <span className="text-[9px] font-bold" style={{
                      color: C.roseText,
                      fontFamily: NUM
                    }}>Overdue</span>
                        </div>}
                    </div>
                  </div>
                </div>
              </motion.button>;
        })}
        </div>
      </motion.div>;
  };

  // ─── MAINTENANCE TAB ─────────────────────────────────────────────────────
  const renderMaintenance = () => {
    const filtered = MAINTENANCE_REQUESTS.filter(r => {
      const statusMatch = maintenanceStatusFilter !== 'All' ? r.status === maintenanceStatusFilter : filterStatus === 'All' || r.status === filterStatus;
      return statusMatch && (filterPriority === 'All' || r.priority === filterPriority) && (r.title.toLowerCase().includes(searchQuery.toLowerCase()) || r.tenant.toLowerCase().includes(searchQuery.toLowerCase()));
    });
    const statusCounts = {
      open: MAINTENANCE_REQUESTS.filter(r => r.status === 'Open').length,
      inProgress: MAINTENANCE_REQUESTS.filter(r => r.status === 'In Progress').length,
      escalated: MAINTENANCE_REQUESTS.filter(r => r.status === 'Escalated').length,
      resolved: MAINTENANCE_REQUESTS.filter(r => r.status === 'Resolved').length
    };
    const statusTiles = [{
      id: 'sc-1',
      label: 'Open',
      count: statusCounts.open,
      color: C.amberText,
      bg: C.amberBg,
      border: C.amberBorder,
      filter: 'Open'
    }, {
      id: 'sc-2',
      label: 'Active',
      count: statusCounts.inProgress,
      color: C.skyText,
      bg: C.skyBg,
      border: C.skyBorder,
      filter: 'In Progress'
    }, {
      id: 'sc-3',
      label: 'Urgent',
      count: statusCounts.escalated,
      color: C.roseText,
      bg: C.roseBg,
      border: C.roseBorder,
      filter: 'Escalated'
    }, {
      id: 'sc-4',
      label: 'Done',
      count: statusCounts.resolved,
      color: C.emeraldText,
      bg: C.emeraldBg,
      border: C.emeraldBorder,
      filter: 'Resolved'
    }];
    return <motion.div key="maintenance" variants={fadeIn} initial="hidden" animate="visible" exit="exit" className="pb-28">
        <div className="px-5 pt-6 pb-4">
          <h2 className="text-[26px] font-bold mb-1" style={{
          fontFamily: SERIF,
          color: C.espresso,
          letterSpacing: '-0.01em',
          transition: 'color 0.4s'
        }}>Maintenance</h2>
          <p className="text-xs" style={{
          color: C.sienna,
          fontFamily: SANS
        }}>Track and manage all service requests</p>

          <div className="grid grid-cols-4 gap-2 mt-4">
            {statusTiles.map((s, i) => {
            const isActive = maintenanceStatusFilter === s.filter;
            return <motion.button key={s.id} custom={i} variants={scaleIn} initial="hidden" animate="visible" onClick={() => setMaintenanceStatusFilter(isActive ? 'All' : s.filter)} whileTap={{
              scale: 0.92
            }} className="rounded-xl p-2.5 text-center relative" style={{
              background: isActive ? `${s.color}22` : s.bg,
              border: `${isActive ? '2px' : '1px'} solid ${isActive ? s.color : s.border}`,
              transition: 'background 0.3s, border-color 0.3s'
            }}>
                  {isActive && <motion.div layoutId="mainStatusDot" className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full border-2" style={{
                background: s.color,
                borderColor: C.bg
              }} transition={{
                type: 'spring',
                stiffness: 380,
                damping: 28
              }} />}
                  <p className="text-lg font-bold" style={{
                fontFamily: NUM,
                color: s.color
              }}>{s.count}</p>
                  <p className="text-[9px] font-semibold" style={{
                color: s.color,
                fontFamily: SANS,
                opacity: isActive ? 1 : 0.8
              }}>{s.label}</p>
                </motion.button>;
          })}
          </div>

          {maintenanceStatusFilter !== 'All' && <motion.div initial={{
          opacity: 0,
          y: -4
        }} animate={{
          opacity: 1,
          y: 0
        }} className="flex items-center gap-2 mt-3">
              <span className="text-[10px] font-semibold" style={{
            color: C.sienna,
            fontFamily: SANS
          }}>Filtering:</span>
              <button onClick={() => setMaintenanceStatusFilter('All')} className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold" style={{
            background: C.goldBg,
            color: C.gold,
            border: `1px solid ${C.goldBorder}`,
            fontFamily: SANS
          }}>
                <span>{maintenanceStatusFilter}</span><X size={9} />
              </button>
            </motion.div>}

          <div className="flex gap-2 mt-4">
            <div className="flex-1 flex items-center gap-2 px-3.5 py-3 rounded-xl" style={{
            background: C.card,
            border: `1px solid ${C.border}`,
            transition: 'background 0.4s'
          }}>
              <Search size={14} style={{
              color: C.sienna
            }} />
              <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Search requests…" className="flex-1 text-sm bg-transparent outline-none" style={{
              color: C.espresso,
              fontFamily: SANS
            }} />
            </div>
            <motion.button aria-label="Filter" onClick={() => openModal('filters')} whileTap={{
            scale: 0.9
          }} className="p-3 rounded-xl" style={{
            background: filterStatus !== 'All' || filterPriority !== 'All' ? C.goldBg : C.card,
            border: `1px solid ${filterStatus !== 'All' || filterPriority !== 'All' ? C.goldBorder : C.border}`,
            color: filterStatus !== 'All' || filterPriority !== 'All' ? C.gold : C.sienna,
            transition: 'background 0.4s'
          }}>
              <Filter size={16} />
            </motion.button>
          </div>
        </div>

        <div className="px-5 space-y-3">
          {filtered.length === 0 && <motion.div initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} className="rounded-2xl p-8 text-center" style={cardStyle}>
              <CheckCircle2 size={28} style={{
            color: C.emeraldText,
            margin: '0 auto 12px'
          }} />
              <p className="text-sm font-semibold" style={{
            color: C.espresso,
            fontFamily: SERIF,
            transition: 'color 0.4s'
          }}>No requests found</p>
              <p className="text-xs mt-1" style={{
            color: C.sienna,
            fontFamily: SANS
          }}>All clear in this category</p>
            </motion.div>}
          {filtered.map((req, i) => {
          const ps = priorityStyle(req.priority);
          const rs = requestStatusStyle(req.status);
          return <motion.button key={req.id} custom={i} variants={slideInLeft} initial="hidden" animate="visible" onClick={() => {
            setSelectedRequest(req);
            openModal('maintenance-detail');
          }} className="w-full text-left rounded-2xl p-4" style={cardStyle} whileTap={{
            scale: 0.99
          }}>
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl flex-shrink-0" style={{
                background: ps.bg,
                color: ps.color,
                border: `1px solid ${ps.border}`,
                transition: 'background 0.4s'
              }}>{categoryIcon(req.category)}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <p className="text-sm font-semibold leading-snug flex-1" style={{
                    color: C.espresso,
                    fontFamily: SERIF,
                    transition: 'color 0.4s'
                  }}>{req.title}</p>
                      <div className="flex flex-col items-end gap-1 flex-shrink-0">
                        <Badge bg={rs.bg} color={rs.color} border={rs.border}>{req.status}</Badge>
                        <Badge bg={ps.bg} color={ps.color} border={ps.border}>{req.priority}</Badge>
                      </div>
                    </div>
                    <p className="text-xs" style={{
                  color: C.sienna,
                  fontFamily: SANS
                }}>
                      <span>{req.unit}</span><span> · </span><span>{req.property}</span>
                    </p>
                    <div className="flex items-center justify-between mt-2.5 pt-2" style={{
                  borderTop: `1px solid ${C.borderLight}`
                }}>
                      <div className="flex items-center gap-1.5">
                        <div className="w-5 h-5 rounded-full overflow-hidden" style={{
                      border: `1px solid ${C.border}`
                    }}>
                          <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${req.assignedTo}`} alt={req.assignedTo} className="w-full h-full" />
                        </div>
                        <span className="text-[10px]" style={{
                      color: C.sienna,
                      fontFamily: SANS
                    }}>
                          {req.assignedTo === 'Unassigned' ? <span style={{
                        color: C.amberText
                      }}>Unassigned</span> : req.assignedTo}
                        </span>
                      </div>
                      <div className="flex items-center gap-1" style={{
                    color: C.sienna
                  }}>
                        <Clock size={10} />
                        <span className="text-[10px]" style={{
                      fontFamily: SANS
                    }}>{req.submittedDate}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.button>;
        })}
        </div>
      </motion.div>;
  };

  // ─── TEAM TAB ─────────────────────────────────────────────────────────────
  const renderTeam = () => {
    const departments = ['All', 'Facilities', 'Management', 'Security', 'Hospitality', 'Finance'];
    const filtered = TEAM_MEMBERS.filter(m => (activeDept === 'All' || m.department === activeDept) && (m.name.toLowerCase().includes(searchQuery.toLowerCase()) || m.role.toLowerCase().includes(searchQuery.toLowerCase())));
    const onDuty = TEAM_MEMBERS.filter(m => m.status === 'On Duty').length;
    return <motion.div key="team" variants={fadeIn} initial="hidden" animate="visible" exit="exit" className="pb-28">
        <div className="px-5 pt-6 pb-4">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-[26px] font-bold mb-0.5" style={{
              fontFamily: SERIF,
              color: C.espresso,
              letterSpacing: '-0.01em',
              transition: 'color 0.4s'
            }}>Team</h2>
              <p className="text-xs" style={{
              color: C.sienna,
              fontFamily: SANS
            }}>
                <span className="font-semibold" style={{
                color: C.emeraldText
              }}>{onDuty} on duty</span>
                <span> of </span><span style={{
                fontFamily: NUM
              }}>{TEAM_MEMBERS.length}</span><span> total staff</span>
              </p>
            </div>
            <motion.button aria-label="Add team member" onClick={() => openModal('add-team')} whileTap={{
            scale: 0.9
          }} className="p-2.5 rounded-xl mt-1" style={{
            background: goldGrad,
            color: '#FAF7F2'
          }}>
              <Plus size={16} />
            </motion.button>
          </div>
          <div className="flex items-center gap-2 px-3.5 py-3 rounded-xl mt-4" style={{
          background: C.card,
          border: `1px solid ${C.border}`,
          transition: 'background 0.4s'
        }}>
            <Search size={14} style={{
            color: C.sienna
          }} />
            <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Search team members…" className="flex-1 text-sm bg-transparent outline-none" style={{
            color: C.espresso,
            fontFamily: SANS
          }} />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1 mt-3">
            {departments.map(dept => <button key={dept} onClick={() => setActiveDept(dept)} className="flex-shrink-0 px-3.5 py-1.5 rounded-full text-[11px] font-semibold" style={activeDept === dept ? {
            background: goldGrad,
            color: '#FAF7F2',
            fontFamily: SANS
          } : {
            background: C.card,
            color: C.umber,
            border: `1px solid ${C.border}`,
            fontFamily: SANS,
            transition: 'background 0.4s'
          }}>
                {dept}
              </button>)}
          </div>
        </div>
        <div className="px-5 space-y-3">
          {filtered.map((member, i) => {
          const ss = teamStatusStyle(member.status);
          return <motion.button key={member.id} custom={i} variants={fadeUp} initial="hidden" animate="visible" onClick={() => {
            setSelectedTeamMember(member);
            openModal('team-detail');
          }} className="w-full text-left rounded-2xl p-4" style={cardStyle} whileTap={{
            scale: 0.99
          }}>
                <div className="flex items-center gap-3.5">
                  <div className="relative flex-shrink-0">
                    <div className="w-12 h-12 rounded-2xl overflow-hidden" style={{
                  border: `1.5px solid ${C.border}`
                }}>
                      <img src={member.avatar} alt={`${member.name} avatar`} className="w-full h-full" />
                    </div>
                    <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2" style={{
                  background: member.status === 'On Duty' ? C.emeraldText : member.status === 'Off Duty' ? C.amberText : C.skyText,
                  borderColor: C.card
                }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <p className="font-semibold text-sm" style={{
                      color: C.espresso,
                      fontFamily: SERIF,
                      transition: 'color 0.4s'
                    }}>{member.name}</p>
                        <p className="text-[11px]" style={{
                      color: C.sienna,
                      fontFamily: SANS
                    }}>{member.role}</p>
                      </div>
                      <Badge bg={ss.bg} color={ss.color} border={ss.border}>{member.status}</Badge>
                    </div>
                    <div className="flex items-center gap-3 mt-2.5 pt-2" style={{
                  borderTop: `1px solid ${C.borderLight}`
                }}>
                      <div className="flex items-center gap-1">
                        <Star size={10} style={{
                      color: C.gold
                    }} />
                        <span className="text-sm font-bold" style={{
                      color: C.gold,
                      fontFamily: NUM
                    }}>{member.rating}</span>
                      </div>
                      <div className="w-px h-3" style={{
                    background: C.border
                  }} />
                      <div className="flex items-center gap-1">
                        <Activity size={10} style={{
                      color: C.sienna
                    }} />
                        <span className="text-[10px]" style={{
                      color: C.sienna,
                      fontFamily: SANS
                    }}>
                          <span className="font-semibold" style={{
                        color: C.espresso
                      }}>{member.assignedTasks}</span>
                          <span> active</span>
                        </span>
                      </div>
                      <div className="w-px h-3" style={{
                    background: C.border
                  }} />
                      <div className="flex items-center gap-1">
                        <CheckCircle2 size={10} style={{
                      color: C.emeraldText
                    }} />
                        <span className="text-[10px]" style={{
                      color: C.sienna,
                      fontFamily: SANS
                    }}>
                          <span className="font-semibold" style={{
                        color: C.emeraldText
                      }}>{member.completedTasks}</span>
                          <span> done</span>
                        </span>
                      </div>
                    </div>
                  </div>
                  <ChevronRight size={13} style={{
                color: C.sienna,
                opacity: 0.4,
                flexShrink: 0
              }} />
                </div>
              </motion.button>;
        })}
        </div>
      </motion.div>;
  };

  // ─── MODAL: TENANT DETAIL ─────────────────────────────────────────────────
  const renderTenantDetail = () => {
    if (!selectedTenant) return null;
    const ss = tenantStatusStyle(selectedTenant.status);
    const scoreColor = selectedTenant.paymentHistory >= 90 ? C.emeraldText : selectedTenant.paymentHistory >= 70 ? C.amberText : C.roseText;
    const scoreBg = selectedTenant.paymentHistory >= 90 ? C.emeraldBg : selectedTenant.paymentHistory >= 70 ? C.amberBg : C.roseBg;
    return <BottomSheet open={activeModal === 'tenant-detail'} onClose={closeModal} title="Tenant Profile">
        <div className="p-5 space-y-5">
          {/* Hero */}
          <div className="rounded-2xl p-5" style={{
          background: C.heroGrad,
          border: `1px solid ${C.goldBorder}`,
          transition: 'background 0.4s'
        }}>
            <div className="flex items-start gap-4">
              <div className="relative flex-shrink-0">
                <div className="w-16 h-16 rounded-2xl overflow-hidden" style={{
                border: `2px solid rgba(212,175,106,0.3)`
              }}>
                  <img src={selectedTenant.avatar} alt={`${selectedTenant.name} avatar`} className="w-full h-full" />
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold" style={{
                fontFamily: SERIF,
                color: C.espresso,
                transition: 'color 0.4s'
              }}>{selectedTenant.name}</h3>
                <p className="text-xs mt-0.5" style={{
                color: C.sienna,
                fontFamily: SANS
              }}>
                  <span>{selectedTenant.unit}</span><span> · </span><span>{selectedTenant.property}</span>
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <Badge bg={ss.bg} color={ss.color} border={ss.border}>{selectedTenant.status}</Badge>
                  <span className="text-[10px]" style={{
                  color: C.sienna,
                  fontFamily: SANS
                }}>Since {selectedTenant.moveInDate}</span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2.5 mt-4">
              {[{
              id: 'td-s1',
              label: 'Monthly Rent',
              value: selectedTenant.monthlyRent,
              color: C.gold,
              bg: C.goldBg,
              border: C.goldBorder
            }, {
              id: 'td-s2',
              label: 'Balance',
              value: selectedTenant.balance,
              color: selectedTenant.balancePositive ? C.emeraldText : C.roseText,
              bg: selectedTenant.balancePositive ? C.emeraldBg : C.roseBg,
              border: selectedTenant.balancePositive ? C.emeraldBorder : C.roseBorder
            }, {
              id: 'td-s3',
              label: 'Lease End',
              value: selectedTenant.leaseEnd,
              color: C.skyText,
              bg: C.skyBg,
              border: C.skyBorder
            }, {
              id: 'td-s4',
              label: 'Open Requests',
              value: `${selectedTenant.openRequests}`,
              color: selectedTenant.openRequests > 0 ? C.amberText : C.emeraldText,
              bg: selectedTenant.openRequests > 0 ? C.amberBg : C.emeraldBg,
              border: selectedTenant.openRequests > 0 ? C.amberBorder : C.emeraldBorder
            }].map(s => <div key={s.id} className="rounded-2xl p-3.5 border" style={{
              background: s.bg,
              borderColor: s.border,
              transition: 'background 0.4s'
            }}>
                  <p className="text-base font-bold leading-none" style={{
                fontFamily: NUM,
                color: s.color
              }}>{s.value}</p>
                  <p className="text-[10px] font-semibold mt-1" style={{
                color: s.color,
                fontFamily: SANS,
                opacity: 0.8
              }}>{s.label}</p>
                </div>)}
            </div>
          </div>

          {/* Contact Info */}
          <div className="rounded-2xl overflow-hidden" style={cardStyle}>
            {[{
            id: 'tc-1',
            icon: <Mail size={14} />,
            label: 'Email',
            value: selectedTenant.email
          }, {
            id: 'tc-2',
            icon: <Phone size={14} />,
            label: 'Phone',
            value: selectedTenant.phone
          }, {
            id: 'tc-3',
            icon: <PhoneCall size={14} />,
            label: 'Emergency Contact',
            value: `${selectedTenant.emergencyContact} · ${selectedTenant.emergencyPhone}`
          }].map((row, i) => <div key={row.id} className="flex items-center gap-3 px-4 py-3.5" style={{
            borderBottom: i < 2 ? `1px solid ${C.borderLight}` : 'none'
          }}>
                <div className="p-2 rounded-xl flex-shrink-0" style={{
              background: C.goldBg,
              color: C.gold
            }}>{row.icon}</div>
                <div>
                  <p className="text-[10px] font-semibold" style={{
                color: C.sienna,
                fontFamily: SANS
              }}>{row.label}</p>
                  <p className="text-sm font-medium" style={{
                color: C.espresso,
                fontFamily: SANS,
                transition: 'color 0.4s'
              }}>{row.value}</p>
                </div>
              </div>)}
          </div>

          {/* Payment History Score */}
          <div className="rounded-2xl p-4" style={{
          background: scoreBg,
          border: `1px solid ${scoreColor}30`,
          transition: 'background 0.4s'
        }}>
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm font-semibold" style={{
              color: C.espresso,
              fontFamily: SERIF,
              transition: 'color 0.4s'
            }}>Payment Reliability</p>
              <p className="text-2xl font-bold" style={{
              fontFamily: NUM,
              color: scoreColor
            }}>{selectedTenant.paymentHistory}%</p>
            </div>
            <div className="h-2 rounded-full overflow-hidden" style={{
            background: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'
          }}>
              <motion.div className="h-full rounded-full" initial={{
              width: 0
            }} animate={{
              width: `${selectedTenant.paymentHistory}%`
            }} transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1]
            }} style={{
              background: scoreColor
            }} />
            </div>
            <p className="text-[10px] mt-1.5" style={{
            color: scoreColor,
            fontFamily: SANS,
            opacity: 0.7
          }}>
              {selectedTenant.paymentHistory >= 90 ? 'Excellent payment record' : selectedTenant.paymentHistory >= 70 ? 'Good standing — monitor' : 'High risk — immediate action required'}
            </p>
          </div>

          {/* Admin Notes */}
          {selectedTenant.notes && <div className="rounded-2xl p-4" style={{
          background: C.elevated,
          border: `1px solid ${C.border}`,
          transition: 'background 0.4s'
        }}>
              <div className="flex items-center gap-2 mb-2">
                <Info size={13} style={{
              color: C.sienna
            }} />
                <p className="text-[10px] font-semibold tracking-[0.15em] uppercase" style={{
              color: C.sienna,
              fontFamily: SANS
            }}>Admin Notes</p>
              </div>
              <p className="text-sm leading-relaxed" style={{
            color: C.umber,
            fontFamily: SANS,
            transition: 'color 0.4s'
          }}>{selectedTenant.notes}</p>
            </div>}

          {/* Actions */}
          <div className="grid grid-cols-2 gap-2.5">
            <button onClick={() => {
            setTenantMsgText('');
            setTenantMsgSent(false);
            setActiveModal('tenant-communication');
          }} className="flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold" style={{
            background: C.skyBg,
            color: C.skyText,
            border: `1px solid ${C.skyBorder}`,
            fontFamily: SANS
          }}>
              <MessageSquare size={14} /><span>Message</span>
            </button>
            <GoldBtn onClick={() => setActiveModal('tenant-payments')} className="flex items-center justify-center gap-2 py-3 w-full">
              <ReceiptText size={14} /><span>Payments</span>
            </GoldBtn>
          </div>
          <button onClick={() => setActiveModal('tenant-lease')} className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium" style={{
          background: C.violetBg,
          color: C.violetText,
          border: `1px solid ${C.violetBorder}`,
          fontFamily: SANS
        }}>
            <FileSignature size={14} /><span>View Lease Agreement</span>
          </button>
          {(selectedTenant.status === 'Late' || selectedTenant.status === 'Delinquent') && <button className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium" style={{
          background: C.roseBg,
          color: C.roseText,
          border: `1px solid ${C.roseBorder}`,
          fontFamily: SANS
        }}>
              <AlertTriangle size={14} /><span>Issue Formal Notice</span>
            </button>}
        </div>
      </BottomSheet>;
  };

  // ─── MODAL: TENANT LEASE AGREEMENTS ──────────────────────────────────────
  const renderTenantLease = () => <BottomSheet open={activeModal === 'tenant-lease'} onClose={closeModal} title="Lease Agreements">
      <div className="p-5 space-y-4">
        {/* Summary Stats */}
        <div className="grid grid-cols-3 gap-2.5">
          {[{
          id: 'ls-1',
          label: 'Active',
          value: `${LEASE_AGREEMENTS.filter(l => l.status === 'Active').length}`,
          color: C.emeraldText,
          bg: C.emeraldBg,
          border: C.emeraldBorder
        }, {
          id: 'ls-2',
          label: 'Expiring',
          value: `${LEASE_AGREEMENTS.filter(l => l.status === 'Expiring Soon').length}`,
          color: C.amberText,
          bg: C.amberBg,
          border: C.amberBorder
        }, {
          id: 'ls-3',
          label: 'Expired',
          value: `${LEASE_AGREEMENTS.filter(l => l.status === 'Expired').length}`,
          color: C.roseText,
          bg: C.roseBg,
          border: C.roseBorder
        }].map(s => <div key={s.id} className="rounded-2xl p-3 text-center border" style={{
          background: s.bg,
          borderColor: s.border,
          transition: 'background 0.4s'
        }}>
              <p className="text-2xl font-bold" style={{
            fontFamily: NUM,
            color: s.color
          }}>{s.value}</p>
              <p className="text-[10px] font-semibold mt-0.5" style={{
            color: s.color,
            fontFamily: SANS,
            opacity: 0.8
          }}>{s.label}</p>
            </div>)}
        </div>

        <Divider color={C.border} />

        {/* Lease List */}
        <div className="space-y-3">
          {LEASE_AGREEMENTS.map((lease, i) => {
          const ls = leaseStatusStyle(lease.status);
          return <motion.div key={lease.id} custom={i} variants={fadeUp} initial="hidden" animate="visible" className="rounded-2xl p-4" style={cardStyle}>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <p className="text-sm font-semibold" style={{
                  color: C.espresso,
                  fontFamily: SERIF,
                  transition: 'color 0.4s'
                }}>{lease.tenantName}</p>
                    <p className="text-[11px]" style={{
                  color: C.sienna,
                  fontFamily: SANS
                }}>
                      <span>{lease.unit}</span><span> · </span><span>{lease.property}</span>
                    </p>
                  </div>
                  <Badge bg={ls.bg} color={ls.color} border={ls.border}>{lease.status}</Badge>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs" style={{
              borderTop: `1px solid ${C.borderLight}`,
              paddingTop: 10
            }}>
                  <div>
                    <p className="text-[9px] font-semibold uppercase tracking-[0.15em]" style={{
                  color: C.sienna,
                  fontFamily: SANS
                }}>Period</p>
                    <p className="font-medium mt-0.5" style={{
                  color: C.umber,
                  fontFamily: SANS,
                  transition: 'color 0.4s'
                }}>{lease.startDate} – {lease.endDate}</p>
                  </div>
                  <div>
                    <p className="text-[9px] font-semibold uppercase tracking-[0.15em]" style={{
                  color: C.sienna,
                  fontFamily: SANS
                }}>Monthly Rent</p>
                    <p className="font-bold mt-0.5" style={{
                  color: C.gold,
                  fontFamily: NUM
                }}>{lease.monthlyRent}</p>
                  </div>
                  <div>
                    <p className="text-[9px] font-semibold uppercase tracking-[0.15em]" style={{
                  color: C.sienna,
                  fontFamily: SANS
                }}>Security Deposit</p>
                    <p className="font-medium mt-0.5" style={{
                  color: C.umber,
                  fontFamily: SANS,
                  transition: 'color 0.4s'
                }}>{lease.securityDeposit}</p>
                  </div>
                  <div>
                    <p className="text-[9px] font-semibold uppercase tracking-[0.15em]" style={{
                  color: C.sienna,
                  fontFamily: SANS
                }}>Renewal</p>
                    <p className="font-medium mt-0.5" style={{
                  color: lease.renewalOffered ? C.emeraldText : C.sienna,
                  fontFamily: SANS
                }}>{lease.renewalOffered ? 'Offered ✓' : 'Not offered'}</p>
                  </div>
                </div>
                {lease.status === 'Expiring Soon' && <button className="w-full mt-3 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5" style={{
              background: goldGrad,
              color: '#FAF7F2',
              fontFamily: SANS
            }}>
                    <Handshake size={13} /><span>Send Renewal Offer</span>
                  </button>}
                {lease.status === 'Expired' && <button className="w-full mt-3 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5" style={{
              background: C.roseBg,
              color: C.roseText,
              border: `1px solid ${C.roseBorder}`,
              fontFamily: SANS
            }}>
                    <AlertTriangle size={13} /><span>Review & Take Action</span>
                  </button>}
              </motion.div>;
        })}
        </div>
      </div>
    </BottomSheet>;

  // ─── MODAL: TENANT PAYMENTS ───────────────────────────────────────────────
  const renderTenantPayments = () => {
    const totalOverdue = PAYMENT_RECORDS.filter(p => p.status === 'Overdue').reduce(acc => acc + 1, 0);
    return <BottomSheet open={activeModal === 'tenant-payments'} onClose={closeModal} title="Payment Processing">
        <div className="p-5 space-y-4">
          {/* Summary */}
          <div className="grid grid-cols-3 gap-2.5">
            {[{
            id: 'ps-1',
            label: 'Paid',
            value: `${PAYMENT_RECORDS.filter(p => p.status === 'Paid').length}`,
            color: C.emeraldText,
            bg: C.emeraldBg,
            border: C.emeraldBorder
          }, {
            id: 'ps-2',
            label: 'Pending',
            value: `${PAYMENT_RECORDS.filter(p => p.status === 'Pending').length}`,
            color: C.amberText,
            bg: C.amberBg,
            border: C.amberBorder
          }, {
            id: 'ps-3',
            label: 'Overdue',
            value: `${totalOverdue}`,
            color: C.roseText,
            bg: C.roseBg,
            border: C.roseBorder
          }].map(s => <div key={s.id} className="rounded-2xl p-3 text-center border" style={{
            background: s.bg,
            borderColor: s.border
          }}>
                <p className="text-2xl font-bold" style={{
              fontFamily: NUM,
              color: s.color
            }}>{s.value}</p>
                <p className="text-[10px] font-semibold mt-0.5" style={{
              color: s.color,
              fontFamily: SANS,
              opacity: 0.8
            }}>{s.label}</p>
              </div>)}
          </div>

          {/* Overdue Alert */}
          {totalOverdue > 0 && <div className="rounded-2xl p-4 flex items-start gap-3" style={{
          background: C.roseBg,
          border: `1px solid ${C.roseBorder}`
        }}>
              <AlertCircle size={18} style={{
            color: C.roseText,
            flexShrink: 0,
            marginTop: 2
          }} />
              <div>
                <p className="text-sm font-semibold" style={{
              color: C.roseText,
              fontFamily: SANS
            }}>Overdue Payments Require Action</p>
                <p className="text-xs mt-0.5" style={{
              color: C.roseText,
              fontFamily: SANS,
              opacity: 0.8
            }}>Send automated reminders or issue formal notices to overdue tenants.</p>
              </div>
            </div>}

          <Divider color={C.border} />

          {/* Payment Records */}
          <div className="space-y-3">
            {PAYMENT_RECORDS.map((payment, i) => {
            const ps = paymentStatusStyle(payment.status);
            return <motion.div key={payment.id} custom={i} variants={fadeUp} initial="hidden" animate="visible" className="rounded-2xl p-4" style={cardStyle}>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div>
                      <p className="text-sm font-semibold" style={{
                    color: C.espresso,
                    fontFamily: SERIF,
                    transition: 'color 0.4s'
                  }}>{payment.tenantName}</p>
                      <p className="text-[11px]" style={{
                    color: C.sienna,
                    fontFamily: SANS
                  }}>
                        <span>{payment.type}</span><span> · </span><span>{payment.month}</span>
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold" style={{
                    color: C.gold,
                    fontFamily: NUM
                  }}>{payment.amount}</p>
                      <Badge bg={ps.bg} color={ps.color} border={ps.border}>{payment.status}</Badge>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-2" style={{
                borderTop: `1px solid ${C.borderLight}`
              }}>
                    <div className="flex items-center gap-1.5">
                      <Calendar size={10} style={{
                    color: C.sienna
                  }} />
                      <span className="text-[10px]" style={{
                    color: C.sienna,
                    fontFamily: SANS
                  }}>Due: {payment.dueDate}</span>
                    </div>
                    <span className="text-[10px]" style={{
                  color: payment.paidDate ? C.emeraldText : C.roseText,
                  fontFamily: SANS,
                  fontWeight: 600
                }}>
                      {payment.paidDate ? `Paid: ${payment.paidDate}` : 'Awaiting payment'}
                    </span>
                  </div>
                  {payment.status === 'Overdue' && <button className="w-full mt-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5" style={{
                background: C.roseBg,
                color: C.roseText,
                border: `1px solid ${C.roseBorder}`,
                fontFamily: SANS
              }}>
                      <Send size={11} /><span>Send Reminder</span>
                    </button>}
                </motion.div>;
          })}
          </div>
        </div>
      </BottomSheet>;
  };

  // ─── MODAL: TENANT COMMUNICATION ─────────────────────────────────────────
  const renderTenantCommunication = () => {
    if (!selectedTenant) return null;
    const QUICK_MSGS = [{
      id: 'tqm-1',
      text: 'Your maintenance request has been received and assigned.'
    }, {
      id: 'tqm-2',
      text: 'Your rent payment is due in 3 days. Please ensure timely payment.'
    }, {
      id: 'tqm-3',
      text: 'Your lease is expiring soon. Please contact us to discuss renewal.'
    }, {
      id: 'tqm-4',
      text: 'A scheduled inspection will take place in your unit next week.'
    }];
    return <BottomSheet open={activeModal === 'tenant-communication'} onClose={() => {
      setActiveModal('tenant-detail');
      setTenantMsgSent(false);
    }} title="Message Tenant">
        <div className="p-5 space-y-4">
          {/* Recipient */}
          <div className="flex items-center gap-3 px-4 py-3 rounded-2xl" style={{
          background: C.heroGrad,
          border: `1px solid ${C.goldBorder}`,
          transition: 'background 0.4s'
        }}>
            <div className="w-10 h-10 rounded-xl overflow-hidden flex-shrink-0" style={{
            border: `1.5px solid rgba(212,175,106,0.3)`
          }}>
              <img src={selectedTenant.avatar} alt={`${selectedTenant.name} avatar`} className="w-full h-full" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold" style={{
              color: C.espresso,
              fontFamily: SERIF,
              transition: 'color 0.4s'
            }}>{selectedTenant.name}</p>
              <p className="text-[11px]" style={{
              color: C.sienna,
              fontFamily: SANS
            }}>
                <span>{selectedTenant.unit}</span><span> · </span><span>{selectedTenant.email}</span>
              </p>
            </div>
          </div>

          {/* Quick Messages */}
          <div>
            <p className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-2.5" style={{
            color: C.sienna,
            fontFamily: SANS
          }}>Quick Messages</p>
            <div className="flex flex-col gap-2">
              {QUICK_MSGS.map(qm => <button key={qm.id} onClick={() => setTenantMsgText(qm.text)} className="text-left px-4 py-2.5 rounded-xl text-xs font-medium transition-all" style={tenantMsgText === qm.text ? {
              background: C.goldBg,
              color: C.gold,
              border: `1px solid ${C.goldBorder}`,
              fontFamily: SANS
            } : {
              background: C.card,
              color: C.umber,
              border: `1px solid ${C.border}`,
              fontFamily: SANS,
              transition: 'background 0.4s'
            }}>
                  {qm.text}
                </button>)}
            </div>
          </div>

          {/* Compose */}
          <div>
            <p className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-1.5" style={{
            color: C.sienna,
            fontFamily: SANS
          }}>Compose</p>
            <textarea rows={3} value={tenantMsgText} onChange={e => setTenantMsgText(e.target.value)} placeholder="Type your message here…" className="w-full px-4 py-3 rounded-xl text-sm outline-none resize-none" style={{
            background: C.card,
            border: `1px solid ${C.border}`,
            color: C.espresso,
            fontFamily: SANS,
            transition: 'background 0.4s, border-color 0.4s'
          }} />
          </div>

          {tenantMsgSent ? <motion.div initial={{
          opacity: 0,
          y: 8
        }} animate={{
          opacity: 1,
          y: 0
        }} className="flex items-center gap-3 px-4 py-3.5 rounded-xl" style={{
          background: C.emeraldBg,
          border: `1px solid ${C.emeraldBorder}`
        }}>
              <CheckCircle2 size={16} style={{
            color: C.emeraldText,
            flexShrink: 0
          }} />
              <p className="text-sm font-semibold" style={{
            color: C.emeraldText,
            fontFamily: SANS
          }}>
                <span>Message sent to </span><span>{selectedTenant.name}</span>
              </p>
            </motion.div> : <GoldBtn onClick={() => {
          if (tenantMsgText.trim()) setTenantMsgSent(true);
        }} disabled={!tenantMsgText.trim()} className="w-full py-4 flex items-center justify-center gap-2" style={{
          opacity: tenantMsgText.trim() ? 1 : 0.5
        }}>
              <Send size={15} /><span>Send Message</span>
            </GoldBtn>}
        </div>
      </BottomSheet>;
  };

  // ─── MODAL: TENANT GUIDELINES ─────────────────────────────────────────────
  const renderTenantGuidelines = () => <BottomSheet open={activeModal === 'tenant-guidelines'} onClose={closeModal} title="Tenant Guidelines">
      <div className="p-5 space-y-4">
        {/* Intro */}
        <div className="rounded-2xl p-4" style={{
        background: C.heroGrad,
        border: `1px solid ${C.goldBorder}`,
        transition: 'background 0.4s'
      }}>
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl" style={{
            background: 'rgba(212,175,106,0.15)',
            color: C.gold
          }}>
              <BookOpen size={18} />
            </div>
            <div>
              <p className="text-sm font-semibold" style={{
              color: C.espresso,
              fontFamily: SERIF,
              transition: 'color 0.4s'
            }}>Resident Handbook</p>
              <p className="text-[11px]" style={{
              color: C.sienna,
              fontFamily: SANS
            }}>Skyline Heights Group · Updated Oct 2023</p>
            </div>
          </div>
          <p className="text-xs mt-3 leading-relaxed" style={{
          color: C.umber,
          fontFamily: SANS,
          transition: 'color 0.4s'
        }}>
            These guidelines apply to all residents across our properties. Admins may share individual sections with tenants directly.
          </p>
        </div>

        {/* Guideline Sections (Accordion) */}
        <div className="space-y-2.5">
          {TENANT_GUIDELINES.map(section => <div key={section.id} className="rounded-2xl overflow-hidden" style={cardStyle}>
              <button onClick={() => setExpandedGuideline(expandedGuideline === section.id ? null : section.id)} className="w-full flex items-center justify-between px-4 py-3.5">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl" style={{
                background: C.goldBg,
                color: C.gold
              }}>{section.icon}</div>
                  <p className="text-sm font-semibold" style={{
                color: C.espresso,
                fontFamily: SERIF,
                transition: 'color 0.4s'
              }}>{section.title}</p>
                </div>
                <motion.div animate={{
              rotate: expandedGuideline === section.id ? 180 : 0
            }} transition={{
              duration: 0.2
            }}>
                  <ChevronDown size={14} style={{
                color: C.sienna
              }} />
                </motion.div>
              </button>
              <AnimatePresence>
                {expandedGuideline === section.id && <motion.div initial={{
              height: 0,
              opacity: 0
            }} animate={{
              height: 'auto',
              opacity: 1
            }} exit={{
              height: 0,
              opacity: 0
            }} transition={{
              duration: 0.22
            }} style={{
              overflow: 'hidden',
              borderTop: `1px solid ${C.borderLight}`
            }}>
                    <ul className="px-4 py-3 space-y-2.5">
                      {section.items.map(item => <li key={item.id} className="flex items-start gap-2.5">
                          <div className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0" style={{
                    background: C.gold
                  }} />
                          <p className="text-xs leading-relaxed" style={{
                    color: C.umber,
                    fontFamily: SANS,
                    transition: 'color 0.4s'
                  }}>{item.text}</p>
                        </li>)}
                    </ul>
                  </motion.div>}
              </AnimatePresence>
            </div>)}
        </div>

        {/* Share Button */}
        <GoldBtn className="w-full py-3.5 flex items-center justify-center gap-2">
          <Send size={14} /><span>Share with All Tenants</span>
        </GoldBtn>
      </div>
    </BottomSheet>;

  // ─── MODAL: TEAM DETAIL ───────────────────────────────────────────────────
  const renderTeamDetail = () => {
    if (!selectedTeamMember) return null;
    const ss = teamStatusStyle(selectedTeamMember.status);
    const completionRate = Math.round(selectedTeamMember.completedTasks / (selectedTeamMember.completedTasks + selectedTeamMember.assignedTasks) * 100);
    return <BottomSheet open={activeModal === 'team-detail'} onClose={closeModal} title="Team Member">
        <div className="p-5 space-y-5">
          <div className="rounded-2xl p-5" style={{
          background: C.heroGrad,
          border: `1px solid ${C.goldBorder}`,
          transition: 'background 0.4s'
        }}>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl overflow-hidden" style={{
              border: `2px solid rgba(212,175,106,0.3)`
            }}>
                <img src={selectedTeamMember.avatar} alt={`${selectedTeamMember.name} avatar`} className="w-full h-full" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold" style={{
                fontFamily: SERIF,
                color: C.espresso,
                transition: 'color 0.4s'
              }}>{selectedTeamMember.name}</h3>
                <p className="text-sm" style={{
                color: C.umber,
                fontFamily: SANS
              }}>{selectedTeamMember.role}</p>
                <div className="flex items-center gap-2 mt-1.5">
                  <Badge bg={ss.bg} color={ss.color} border={ss.border}>{selectedTeamMember.status}</Badge>
                  <span className="text-[10px]" style={{
                  color: C.sienna,
                  fontFamily: SANS
                }}>{selectedTeamMember.department}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1.5 mt-4 px-3 py-2 rounded-xl" style={{
            background: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.6)'
          }}>
              <Star size={13} style={{
              color: C.gold
            }} />
              <span className="text-sm font-bold" style={{
              color: C.gold,
              fontFamily: SERIF
            }}>{selectedTeamMember.rating}</span>
              <span className="text-xs" style={{
              color: C.sienna,
              fontFamily: SANS
            }}>· Resident Rating</span>
              <span className="mx-2" style={{
              color: C.border
            }}>·</span>
              <span className="text-xs" style={{
              color: C.sienna,
              fontFamily: SANS
            }}>Joined {selectedTeamMember.joinDate}</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            {[{
            id: 'ts-1',
            label: 'Active',
            value: `${selectedTeamMember.assignedTasks}`,
            color: C.amberText,
            bg: C.amberBg,
            border: C.amberBorder
          }, {
            id: 'ts-2',
            label: 'Completed',
            value: `${selectedTeamMember.completedTasks}`,
            color: C.emeraldText,
            bg: C.emeraldBg,
            border: C.emeraldBorder
          }, {
            id: 'ts-3',
            label: 'Success Rate',
            value: `${completionRate}%`,
            color: C.skyText,
            bg: C.skyBg,
            border: C.skyBorder
          }].map(stat => <div key={stat.id} className="rounded-2xl p-3 text-center border" style={{
            background: stat.bg,
            borderColor: stat.border,
            transition: 'background 0.4s'
          }}>
                <p className="text-xl font-bold" style={{
              fontFamily: NUM,
              color: stat.color
            }}>{stat.value}</p>
                <p className="text-[10px] font-semibold" style={{
              color: stat.color,
              fontFamily: SANS,
              opacity: 0.8
            }}>{stat.label}</p>
              </div>)}
          </div>

          <div className="rounded-2xl overflow-hidden" style={cardStyle}>
            {[{
            id: 'td-1',
            icon: <Mail size={14} />,
            label: 'Email',
            value: selectedTeamMember.email
          }, {
            id: 'td-2',
            icon: <Phone size={14} />,
            label: 'Phone',
            value: selectedTeamMember.phone
          }, {
            id: 'td-3',
            icon: <Wrench size={14} />,
            label: 'Specialty',
            value: selectedTeamMember.specialty
          }, {
            id: 'td-4',
            icon: <Hash size={14} />,
            label: 'Department',
            value: selectedTeamMember.department
          }].map((row, i) => <div key={row.id} className="flex items-center gap-3 px-4 py-3.5" style={{
            borderBottom: i < 3 ? `1px solid ${C.borderLight}` : 'none'
          }}>
                <div className="p-2 rounded-xl flex-shrink-0" style={{
              background: C.goldBg,
              color: C.gold
            }}>{row.icon}</div>
                <div>
                  <p className="text-[10px] font-semibold" style={{
                color: C.sienna,
                fontFamily: SANS
              }}>{row.label}</p>
                  <p className="text-sm font-medium" style={{
                color: C.espresso,
                fontFamily: SANS,
                transition: 'color 0.4s'
              }}>{row.value}</p>
                </div>
              </div>)}
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <button onClick={() => {
            setMessageText('');
            setMessageSent(false);
            setActiveModal('message-team');
          }} className="flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold" style={{
            background: C.skyBg,
            color: C.skyText,
            border: `1px solid ${C.skyBorder}`,
            fontFamily: SANS
          }}>
              <MessageSquare size={14} /><span>Message</span>
            </button>
            <GoldBtn onClick={() => {
            setTaskTitle('');
            setTaskDesc('');
            setTaskDue('');
            setTaskPriority('Medium');
            setTaskAssigned(false);
            setActiveModal('assign-task');
          }} className="flex items-center justify-center gap-2 py-3 w-full">
              <Calendar size={14} /><span>Assign Task</span>
            </GoldBtn>
          </div>
        </div>
      </BottomSheet>;
  };

  // ─── MODAL: MAINTENANCE DETAIL ────────────────────────────────────────────
  const renderMaintenanceDetail = () => {
    if (!selectedRequest) return null;
    const ps = priorityStyle(selectedRequest.priority);
    const rs = requestStatusStyle(selectedRequest.status);
    return <BottomSheet open={activeModal === 'maintenance-detail'} onClose={() => {
      setActiveModal('team-detail');
      setMessageSent(false);
    }} title="Request Detail">
        <div className="p-5 space-y-5">
          <div className="rounded-2xl p-5" style={{
          background: C.heroGrad,
          border: `1px solid ${C.goldBorder}`,
          transition: 'background 0.4s'
        }}>
            <div className="flex items-start justify-between gap-3 mb-3">
              <h3 className="text-lg font-bold leading-tight flex-1" style={{
              fontFamily: SERIF,
              color: C.espresso,
              transition: 'color 0.4s'
            }}>{selectedRequest.title}</h3>
              <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
                <Badge bg={rs.bg} color={rs.color} border={rs.border}>{selectedRequest.status}</Badge>
                <Badge bg={ps.bg} color={ps.color} border={ps.border}>{selectedRequest.priority} Priority</Badge>
              </div>
            </div>
            <p className="text-sm leading-relaxed" style={{
            color: C.umber,
            fontFamily: SANS
          }}>{selectedRequest.description}</p>
          </div>

          <div className="rounded-2xl overflow-hidden" style={cardStyle}>
            {[{
            id: 'md-1',
            icon: <User size={14} />,
            label: 'Tenant',
            value: selectedRequest.tenant
          }, {
            id: 'md-2',
            icon: <Building2 size={14} />,
            label: 'Location',
            value: `${selectedRequest.unit} · ${selectedRequest.property}`
          }, {
            id: 'md-3',
            icon: <Wrench size={14} />,
            label: 'Category',
            value: selectedRequest.category
          }, {
            id: 'md-4',
            icon: <Calendar size={14} />,
            label: 'Submitted',
            value: selectedRequest.submittedDate
          }, {
            id: 'md-5',
            icon: <Clock size={14} />,
            label: 'Due Date',
            value: selectedRequest.dueDate
          }].map((row, i) => <div key={row.id} className="flex items-center gap-3 px-4 py-3.5" style={{
            borderBottom: i < 4 ? `1px solid ${C.borderLight}` : 'none'
          }}>
                <div className="p-2 rounded-xl flex-shrink-0" style={{
              background: C.goldBg,
              color: C.gold
            }}>{row.icon}</div>
                <div>
                  <p className="text-[10px] font-semibold" style={{
                color: C.sienna,
                fontFamily: SANS
              }}>{row.label}</p>
                  <p className="text-sm font-medium" style={{
                color: C.espresso,
                fontFamily: SANS,
                transition: 'color 0.4s'
              }}>{row.value}</p>
                </div>
              </div>)}
          </div>

          <div>
            <p className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-2.5" style={{
            color: C.sienna,
            fontFamily: SANS
          }}>Assigned Technician</p>
            {selectedRequest.assignedTo === 'Unassigned' ? <div className="space-y-3">
                <div className="rounded-2xl p-4 flex items-center gap-3" style={{
              background: C.amberBg,
              border: `1px solid ${C.amberBorder}`
            }}>
                  <AlertCircle size={18} style={{
                color: C.amberText
              }} />
                  <div>
                    <p className="text-sm font-semibold" style={{
                  color: C.amberText,
                  fontFamily: SANS
                }}>Not yet assigned</p>
                    <p className="text-xs" style={{
                  color: C.amberText,
                  fontFamily: SANS,
                  opacity: 0.7
                }}>Assign a team member to this request</p>
                  </div>
                </div>
                <GoldBtn onClick={() => {
              setRequestAssigned(false);
              setAssignedTechName('');
              setActiveModal('assign-request');
            }} className="w-full flex items-center justify-center gap-2 py-3">
                  <Users size={14} /><span>Assign to Team Member</span>
                </GoldBtn>
              </div> : <div className="rounded-2xl p-4 flex items-center gap-3" style={cardStyle}>
                <div className="w-10 h-10 rounded-xl overflow-hidden flex-shrink-0" style={{
              border: `1.5px solid rgba(212,175,106,0.3)`
            }}>
                  <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${selectedRequest.assignedTo}`} alt={selectedRequest.assignedTo} className="w-full h-full" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold" style={{
                color: C.espresso,
                fontFamily: SERIF,
                transition: 'color 0.4s'
              }}>{selectedRequest.assignedTo}</p>
                  <p className="text-xs" style={{
                color: C.sienna,
                fontFamily: SANS
              }}>Facilities Team</p>
                </div>
                <button aria-label="Message team" onClick={() => {
              setMessageText('');
              setMessageSent(false);
              const member = TEAM_MEMBERS.find(m => m.name === selectedRequest.assignedTo);
              if (member) setSelectedTeamMember(member);
              setActiveModal('message-team');
            }} className="p-2 rounded-xl" style={{
              background: C.skyBg,
              color: C.skyText,
              border: `1px solid ${C.skyBorder}`
            }}>
                  <MessageSquare size={13} />
                </button>
              </div>}
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <button onClick={() => {
            setRequestAssigned(false);
            setAssignedTechName('');
            setActiveModal('assign-request');
          }} className="flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold" style={{
            background: C.skyBg,
            color: C.skyText,
            border: `1px solid ${C.skyBorder}`,
            fontFamily: SANS
          }}>
              <Edit2 size={14} /><span>{selectedRequest.assignedTo === 'Unassigned' ? 'Assign' : 'Reassign'}</span>
            </button>
            <GoldBtn className="flex items-center justify-center gap-2 py-3 w-full">
              <CheckCircle2 size={14} /><span>Mark Resolved</span>
            </GoldBtn>
          </div>

          {selectedRequest.status !== 'Escalated' && <button className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium" style={{
          background: C.roseBg,
          color: C.roseText,
          border: `1px solid ${C.roseBorder}`,
          fontFamily: SANS
        }}>
              <AlertCircle size={14} /><span>Escalate Request</span>
            </button>}
        </div>
      </BottomSheet>;
  };

  // ─── MODAL: ASSIGN REQUEST ────────────────────────────────────────────────
  const renderAssignRequest = () => {
    if (!selectedRequest) return null;
    const ps = priorityStyle(selectedRequest.priority);
    return <BottomSheet open={activeModal === 'assign-request'} onClose={() => {
      setActiveModal('maintenance-detail');
      setRequestAssigned(false);
      setAssignedTechName('');
    }} title="Assign Request">
        <div className="p-5 space-y-5">
          <div className="rounded-2xl p-4 flex items-start gap-3" style={{
          background: C.heroGrad,
          border: `1px solid ${C.goldBorder}`,
          transition: 'background 0.4s'
        }}>
            <div className="p-2.5 rounded-xl flex-shrink-0" style={{
            background: ps.bg,
            color: ps.color,
            border: `1px solid ${ps.border}`
          }}>{categoryIcon(selectedRequest.category)}</div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold leading-snug" style={{
              fontFamily: SERIF,
              color: C.espresso,
              transition: 'color 0.4s'
            }}>{selectedRequest.title}</p>
              <p className="text-xs mt-0.5" style={{
              color: C.sienna,
              fontFamily: SANS
            }}>
                <span>{selectedRequest.unit}</span><span> · </span><span>{selectedRequest.property}</span>
              </p>
            </div>
          </div>

          <div>
            <p className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-3" style={{
            color: C.sienna,
            fontFamily: SANS
          }}>Select Team Member</p>
            <div className="space-y-2.5">
              {TEAM_MEMBERS.map(member => {
              const ss = teamStatusStyle(member.status);
              const isSelected = assignedTechName === member.name;
              return <motion.button key={member.id} onClick={() => setAssignedTechName(isSelected ? '' : member.name)} whileTap={{
                scale: 0.98
              }} className="w-full text-left rounded-2xl p-3.5 flex items-center gap-3" style={isSelected ? {
                background: C.goldBg,
                border: `2px solid ${C.goldBorder}`,
                transition: 'background 0.3s'
              } : {
                ...cardStyle,
                border: `1px solid ${C.border}`
              }}>
                    <div className="relative flex-shrink-0">
                      <div className="w-10 h-10 rounded-xl overflow-hidden" style={{
                    border: `1.5px solid ${isSelected ? C.goldBorder : C.border}`
                  }}>
                        <img src={member.avatar} alt={`${member.name} avatar`} className="w-full h-full" />
                      </div>
                      <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2" style={{
                    background: member.status === 'On Duty' ? C.emeraldText : member.status === 'Off Duty' ? C.amberText : C.skyText,
                    borderColor: C.card
                  }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold" style={{
                    color: isSelected ? C.gold : C.espresso,
                    fontFamily: SERIF,
                    transition: 'color 0.3s'
                  }}>{member.name}</p>
                      <p className="text-[11px]" style={{
                    color: C.sienna,
                    fontFamily: SANS
                  }}>{member.role}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1.5">
                      <Badge bg={ss.bg} color={ss.color} border={ss.border}>{member.status}</Badge>
                      <span className="text-[9px] font-medium" style={{
                    color: C.sienna,
                    fontFamily: SANS
                  }}>
                        <span style={{
                      color: C.amberText,
                      fontWeight: 700
                    }}>{member.assignedTasks}</span>
                        <span> active</span>
                      </span>
                    </div>
                    {isSelected && <motion.div initial={{
                  scale: 0
                }} animate={{
                  scale: 1
                }} className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{
                  background: goldGrad
                }}>
                        <CheckCircle2 size={12} style={{
                    color: '#FAF7F2'
                  }} />
                      </motion.div>}
                  </motion.button>;
            })}
            </div>
          </div>

          {requestAssigned ? <motion.div initial={{
          opacity: 0,
          y: 8
        }} animate={{
          opacity: 1,
          y: 0
        }} className="flex items-center gap-3 px-4 py-3.5 rounded-xl" style={{
          background: C.emeraldBg,
          border: `1px solid ${C.emeraldBorder}`
        }}>
              <CheckCircle2 size={16} style={{
            color: C.emeraldText,
            flexShrink: 0
          }} />
              <p className="text-sm font-semibold" style={{
            color: C.emeraldText,
            fontFamily: SANS
          }}>
                <span>Task assigned to </span><span>{assignedTechName}</span>
              </p>
            </motion.div> : <GoldBtn onClick={() => {
          if (assignedTechName) setRequestAssigned(true);
        }} disabled={!assignedTechName} className="w-full py-4 flex items-center justify-center gap-2" style={{
          opacity: assignedTechName ? 1 : 0.5
        }}>
              <Calendar size={15} /><span>Assign Task</span>
            </GoldBtn>}
        </div>
      </BottomSheet>;
  };

  // ─── MODAL: NOTIFICATIONS ─────────────────────────────────────────────────
  const renderNotificationsModal = () => {
    const notifColors: Record<AdminNotification['type'], {
      color: string;
      bg: string;
      icon: React.ReactNode;
    }> = {
      alert: {
        color: C.roseText,
        bg: C.roseBg,
        icon: <AlertCircle size={14} />
      },
      payment: {
        color: C.emeraldText,
        bg: C.emeraldBg,
        icon: <CreditCard size={14} />
      },
      maintenance: {
        color: C.amberText,
        bg: C.amberBg,
        icon: <Wrench size={14} />
      },
      team: {
        color: C.violetText,
        bg: C.violetBg,
        icon: <Users size={14} />
      },
      tenant: {
        color: C.skyText,
        bg: C.skyBg,
        icon: <UserCheck size={14} />
      }
    };
    return <BottomSheet open={activeModal === 'notifications'} onClose={closeModal} title="Notifications">
        <div className="p-5 space-y-3">
          {ADMIN_NOTIFICATIONS.map(notif => {
          const nc = notifColors[notif.type];
          return <div key={notif.id} className="rounded-2xl p-4" style={notif.read ? cardStyle : {
            background: C.goldBg,
            border: `1px solid ${C.goldBorder}`,
            transition: 'background 0.4s'
          }}>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl flex-shrink-0" style={{
                background: nc.bg,
                color: nc.color
              }}>{nc.icon}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-semibold leading-snug" style={{
                    color: C.espresso,
                    fontFamily: SANS,
                    transition: 'color 0.4s'
                  }}>{notif.title}</p>
                      {!notif.read && <span className="w-2 h-2 rounded-full flex-shrink-0 mt-1.5" style={{
                    background: C.gold
                  }} />}
                    </div>
                    <p className="text-[11px] mt-1 leading-relaxed" style={{
                  color: C.sienna,
                  fontFamily: SANS
                }}>{notif.description}</p>
                    <p className="text-[10px] mt-1.5 font-medium" style={{
                  color: C.sienna,
                  opacity: 0.6,
                  fontFamily: SANS
                }}>{notif.time}</p>
                  </div>
                </div>
              </div>;
        })}
        </div>
      </BottomSheet>;
  };

  // ─── MODAL: FILTERS ───────────────────────────────────────────────────────
  const renderFiltersModal = () => <BottomSheet open={activeModal === 'filters'} onClose={closeModal} title="Filter & Sort">
      <div className="p-5 space-y-5">
        {activeTab === 'tenants' && <div>
            <p className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-3" style={{
          color: C.sienna,
          fontFamily: SANS
        }}>Tenant Status</p>
            <div className="flex flex-wrap gap-2">
              {['All', 'Current', 'Late', 'Delinquent', 'Vacating'].map(s => <button key={s} onClick={() => setFilterStatus(s)} className="px-4 py-2 rounded-full text-xs font-semibold" style={filterStatus === s ? {
            background: goldGrad,
            color: '#FAF7F2',
            fontFamily: SANS
          } : {
            background: C.card,
            color: C.umber,
            border: `1px solid ${C.border}`,
            fontFamily: SANS,
            transition: 'background 0.4s'
          }}>{s}</button>)}
            </div>
            <div className="mt-5">
              <p className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-3" style={{
            color: C.sienna,
            fontFamily: SANS
          }}>Property</p>
              <div className="flex flex-wrap gap-2">
                {['All', ...Array.from(new Set(TENANTS.map(t => t.property)))].map(prop => <button key={prop} onClick={() => setFilterProperty(prop)} className="px-4 py-2 rounded-full text-xs font-semibold" style={filterProperty === prop ? {
              background: goldGrad,
              color: '#FAF7F2',
              fontFamily: SANS
            } : {
              background: C.card,
              color: C.umber,
              border: `1px solid ${C.border}`,
              fontFamily: SANS,
              transition: 'background 0.4s'
            }}>{prop === 'All' ? 'All Properties' : prop}</button>)}
              </div>
            </div>
          </div>}
        {activeTab === 'maintenance' && <div className="space-y-5">
            <div>
              <p className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-3" style={{
            color: C.sienna,
            fontFamily: SANS
          }}>Request Status</p>
              <div className="flex flex-wrap gap-2">
                {['All', 'Open', 'In Progress', 'Escalated', 'Resolved'].map(s => <button key={s} onClick={() => setFilterStatus(s)} className="px-4 py-2 rounded-full text-xs font-semibold" style={filterStatus === s ? {
              background: goldGrad,
              color: '#FAF7F2',
              fontFamily: SANS
            } : {
              background: C.card,
              color: C.umber,
              border: `1px solid ${C.border}`,
              fontFamily: SANS,
              transition: 'background 0.4s'
            }}>{s}</button>)}
              </div>
            </div>
            <div>
              <p className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-3" style={{
            color: C.sienna,
            fontFamily: SANS
          }}>Priority</p>
              <div className="flex flex-wrap gap-2">
                {['All', 'High', 'Medium', 'Low'].map(p => <button key={p} onClick={() => setFilterPriority(p)} className="px-4 py-2 rounded-full text-xs font-semibold" style={filterPriority === p ? {
              background: goldGrad,
              color: '#FAF7F2',
              fontFamily: SANS
            } : {
              background: C.card,
              color: C.umber,
              border: `1px solid ${C.border}`,
              fontFamily: SANS,
              transition: 'background 0.4s'
            }}>{p}</button>)}
              </div>
            </div>
          </div>}
        <GoldBtn onClick={closeModal} className="w-full py-3.5 flex items-center justify-center gap-2">
          <span>Apply Filters</span>
        </GoldBtn>
        <button onClick={() => {
        setFilterStatus('All');
        setFilterPriority('All');
        setFilterProperty('All');
        closeModal();
      }} className="w-full py-3 rounded-xl text-sm font-medium" style={{
        background: C.elevated,
        color: C.umber,
        border: `1px solid ${C.border}`,
        fontFamily: SANS,
        transition: 'color 0.4s'
      }}>
          Clear All
        </button>
      </div>
    </BottomSheet>;

  // ─── MODAL: PROPERTY BREAKDOWN ────────────────────────────────────────────
  const renderPropertyBreakdown = () => <BottomSheet open={activeModal === 'property-breakdown'} onClose={closeModal} title="Portfolio Breakdown">
      <div className="p-5 space-y-4">
        <div className="grid grid-cols-2 gap-2.5">
          {[{
          id: 'pb-s1',
          label: 'Properties',
          value: `${PROPERTY_BREAKDOWN.length}`,
          color: C.gold,
          bg: C.goldBg,
          border: C.goldBorder
        }, {
          id: 'pb-s2',
          label: 'Total Units',
          value: `${PROPERTY_BREAKDOWN.reduce((a, p) => a + p.units, 0)}`,
          color: C.skyText,
          bg: C.skyBg,
          border: C.skyBorder
        }, {
          id: 'pb-s3',
          label: 'Occupancy',
          value: '94.8%',
          color: C.emeraldText,
          bg: C.emeraldBg,
          border: C.emeraldBorder
        }, {
          id: 'pb-s4',
          label: 'Total Tenants',
          value: `${TENANTS.length}`,
          color: C.violetText,
          bg: C.violetBg,
          border: C.violetBorder
        }].map(s => <div key={s.id} className="rounded-2xl p-3.5 border" style={{
          background: s.bg,
          borderColor: s.border,
          transition: 'background 0.4s'
        }}>
              <p className="text-xl font-bold leading-none" style={{
            fontFamily: NUM,
            color: s.color
          }}>{s.value}</p>
              <p className="text-[10px] font-semibold mt-1" style={{
            color: s.color,
            fontFamily: SANS,
            opacity: 0.8
          }}>{s.label}</p>
            </div>)}
        </div>
        <Divider color={C.border} />
        <div className="space-y-3">
          {PROPERTY_BREAKDOWN.map((prop, i) => {
          const occupancyPct = Math.round(prop.occupied / prop.units * 100);
          return <motion.div key={prop.id} custom={i} variants={fadeUp} initial="hidden" animate="visible" className="rounded-2xl p-4" style={cardStyle}>
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="text-sm font-semibold" style={{
                  color: C.espresso,
                  fontFamily: SERIF,
                  transition: 'color 0.4s'
                }}>{prop.name}</p>
                    <p className="text-xs" style={{
                  color: C.sienna,
                  fontFamily: SANS
                }}>{prop.occupied}/{prop.units} occupied</p>
                  </div>
                  <p className="text-sm font-bold" style={{
                color: C.gold,
                fontFamily: NUM
              }}>{prop.revenue}</p>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden" style={{
              background: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)'
            }}>
                  <motion.div className="h-full rounded-full" initial={{
                width: 0
              }} animate={{
                width: `${occupancyPct}%`
              }} transition={{
                duration: 0.7,
                ease: [0.22, 1, 0.36, 1]
              }} style={{
                background: occupancyPct >= 90 ? C.emeraldText : C.amberText
              }} />
                </div>
                <p className="text-[10px] mt-1.5 text-right" style={{
              color: C.sienna,
              fontFamily: NUM
            }}>{occupancyPct}% occupied</p>
              </motion.div>;
        })}
        </div>
      </div>
    </BottomSheet>;

  // ─── MODAL: ADD TENANT ────────────────────────────────────────────────────
  const renderAddTenant = () => <BottomSheet open={activeModal === 'add-tenant'} onClose={closeModal} title="Add New Tenant">
      <div className="p-5 space-y-4">
        <div className="flex flex-col items-center py-4">
          <div className="w-20 h-20 rounded-2xl flex items-center justify-center mb-3" style={{
          background: C.goldBg,
          border: `2px dashed ${C.goldBorder}`
        }}>
            <Camera size={24} style={{
            color: C.gold
          }} />
          </div>
          <p className="text-xs" style={{
          color: C.sienna,
          fontFamily: SANS
        }}>Upload photo</p>
        </div>
        <Divider color={C.border} />
        {[{
        id: 'at-1',
        label: 'Full Name',
        placeholder: 'e.g. Sarah Jenkins',
        type: 'text'
      }, {
        id: 'at-2',
        label: 'Email Address',
        placeholder: 'tenant@email.com',
        type: 'email'
      }, {
        id: 'at-3',
        label: 'Phone Number',
        placeholder: '+1 (555) 000-0000',
        type: 'tel'
      }, {
        id: 'at-4',
        label: 'Unit',
        placeholder: 'e.g. Unit 402',
        type: 'text'
      }, {
        id: 'at-5',
        label: 'Monthly Rent',
        placeholder: 'e.g. AED 4,200',
        type: 'text'
      }, {
        id: 'at-6',
        label: 'Emergency Contact',
        placeholder: 'Contact name & number',
        type: 'text'
      }].map(field => <div key={field.id}>
            <label className="text-[10px] font-semibold tracking-[0.2em] uppercase block mb-1.5" style={{
          color: C.sienna,
          fontFamily: SANS
        }}>{field.label}</label>
            <input type={field.type} placeholder={field.placeholder} className="w-full px-4 py-3 rounded-xl text-sm outline-none" style={{
          background: C.card,
          border: `1px solid ${C.border}`,
          color: C.espresso,
          fontFamily: SANS,
          transition: 'background 0.4s, border-color 0.4s'
        }} />
          </div>)}
        <div>
          <label className="text-[10px] font-semibold tracking-[0.2em] uppercase block mb-1.5" style={{
          color: C.sienna,
          fontFamily: SANS
        }}>Lease Period</label>
          <div className="flex gap-2">
            <input type="date" placeholder="Start date" className="flex-1 px-3 py-3 rounded-xl text-sm outline-none" style={{
            background: C.card,
            border: `1px solid ${C.border}`,
            color: C.espresso,
            fontFamily: SANS
          }} />
            <input type="date" placeholder="End date" className="flex-1 px-3 py-3 rounded-xl text-sm outline-none" style={{
            background: C.card,
            border: `1px solid ${C.border}`,
            color: C.espresso,
            fontFamily: SANS
          }} />
          </div>
        </div>
        <GoldBtn onClick={closeModal} className="w-full py-4 flex items-center justify-center gap-2 mt-2">
          <Plus size={15} /><span>Add Tenant</span>
        </GoldBtn>
      </div>
    </BottomSheet>;

  // ─── MODAL: ADD TEAM ──────────────────────────────────────────────────────
  const renderAddTeam = () => <BottomSheet open={activeModal === 'add-team'} onClose={closeModal} title="Add Team Member">
      <div className="p-5 space-y-4">
        <div className="flex flex-col items-center py-4">
          <div className="w-20 h-20 rounded-2xl flex items-center justify-center mb-3" style={{
          background: C.goldBg,
          border: `2px dashed ${C.goldBorder}`
        }}>
            <Camera size={24} style={{
            color: C.gold
          }} />
          </div>
          <p className="text-xs" style={{
          color: C.sienna,
          fontFamily: SANS
        }}>Upload photo</p>
        </div>
        <Divider color={C.border} />
        {[{
        id: 'atm-1',
        label: 'Full Name',
        placeholder: 'e.g. Diego Reyes',
        type: 'text'
      }, {
        id: 'atm-2',
        label: 'Role',
        placeholder: 'e.g. Maintenance Technician',
        type: 'text'
      }, {
        id: 'atm-3',
        label: 'Email Address',
        placeholder: 'team@skyline.com',
        type: 'email'
      }, {
        id: 'atm-4',
        label: 'Phone Number',
        placeholder: '+1 (555) 000-0000',
        type: 'tel'
      }, {
        id: 'atm-5',
        label: 'Specialty',
        placeholder: 'e.g. Plumbing & HVAC',
        type: 'text'
      }].map(field => <div key={field.id}>
            <label className="text-[10px] font-semibold tracking-[0.2em] uppercase block mb-1.5" style={{
          color: C.sienna,
          fontFamily: SANS
        }}>{field.label}</label>
            <input type={field.type} placeholder={field.placeholder} className="w-full px-4 py-3 rounded-xl text-sm outline-none" style={{
          background: C.card,
          border: `1px solid ${C.border}`,
          color: C.espresso,
          fontFamily: SANS,
          transition: 'background 0.4s, border-color 0.4s'
        }} />
          </div>)}
        <div>
          <label className="text-[10px] font-semibold tracking-[0.2em] uppercase block mb-2" style={{
          color: C.sienna,
          fontFamily: SANS
        }}>Department</label>
          <div className="flex flex-wrap gap-2">
            {['Facilities', 'Management', 'Security', 'Hospitality', 'Finance'].map(dept => <button key={dept} className="px-3.5 py-2 rounded-full text-xs font-semibold" style={{
            color: C.sienna,
            fontFamily: SANS
          }}>{dept}</button>)}
          </div>
        </div>
        <GoldBtn onClick={closeModal} className="w-full py-4 flex items-center justify-center gap-2 mt-2">
          <Plus size={15} /><span>Add Team Member</span>
        </GoldBtn>
      </div>
    </BottomSheet>;

  // ─── MODAL: MESSAGE TEAM MEMBER ───────────────────────────────────────────
  const renderMessageTeam = () => {
    if (!selectedTeamMember) return null;
    const QUICK_MESSAGES = [{
      id: 'qm-1',
      text: 'Can you check in on Unit 402 today?'
    }, {
      id: 'qm-2',
      text: 'Please update the task status when done.'
    }, {
      id: 'qm-3',
      text: 'A new request has been assigned to you.'
    }, {
      id: 'qm-4',
      text: 'Great work on the recent tasks!'
    }];
    return <BottomSheet open={activeModal === 'message-team'} onClose={() => {
      setActiveModal('team-detail');
      setMessageSent(false);
    }} title="Send Message">
        <div className="p-5 space-y-4">
          <div className="flex items-center gap-3 px-4 py-3 rounded-2xl" style={{
          background: C.heroGrad,
          border: `1px solid ${C.goldBorder}`,
          transition: 'background 0.4s'
        }}>
            <div className="w-10 h-10 rounded-xl overflow-hidden flex-shrink-0" style={{
            border: `1.5px solid rgba(212,175,106,0.3)`
          }}>
              <img src={selectedTeamMember.avatar} alt={`${selectedTeamMember.name} avatar`} className="w-full h-full" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold" style={{
              color: C.espresso,
              fontFamily: SERIF,
              transition: 'color 0.4s'
            }}>{selectedTeamMember.name}</p>
              <p className="text-[11px]" style={{
              color: C.sienna,
              fontFamily: SANS
            }}>{selectedTeamMember.role} · {selectedTeamMember.department}</p>
            </div>
            <div className="w-2 h-2 rounded-full flex-shrink-0" style={{
            background: selectedTeamMember.status === 'On Duty' ? C.emeraldText : selectedTeamMember.status === 'Off Duty' ? C.amberText : C.skyText
          }} />
          </div>

          <div>
            <p className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-2.5" style={{
            color: C.sienna,
            fontFamily: SANS
          }}>Quick Messages</p>
            <div className="flex flex-col gap-2">
              {QUICK_MESSAGES.map(qm => <button key={qm.id} onClick={() => setMessageText(qm.text)} className="text-left px-4 py-2.5 rounded-xl text-xs font-medium transition-all" style={messageText === qm.text ? {
              background: C.goldBg,
              color: C.gold,
              border: `1px solid ${C.goldBorder}`,
              fontFamily: SANS
            } : {
              background: C.card,
              color: C.umber,
              border: `1px solid ${C.border}`,
              fontFamily: SANS,
              transition: 'background 0.4s'
            }}>
                  {qm.text}
                </button>)}
            </div>
          </div>

          <div>
            <p className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-1.5" style={{
            color: C.sienna,
            fontFamily: SANS
          }}>Compose</p>
            <textarea rows={3} value={messageText} onChange={e => setMessageText(e.target.value)} placeholder="Type your message here…" className="w-full px-4 py-3 rounded-xl text-sm outline-none resize-none" style={{
            background: C.card,
            border: `1px solid ${C.border}`,
            color: C.espresso,
            fontFamily: SANS,
            transition: 'background 0.4s, border-color 0.4s'
          }} />
          </div>

          {messageSent ? <motion.div initial={{
          opacity: 0,
          y: 8
        }} animate={{
          opacity: 1,
          y: 0
        }} className="flex items-center gap-3 px-4 py-3.5 rounded-xl" style={{
          background: C.emeraldBg,
          border: `1px solid ${C.emeraldBorder}`
        }}>
              <CheckCircle2 size={16} style={{
            color: C.emeraldText,
            flexShrink: 0
          }} />
              <p className="text-sm font-semibold" style={{
            color: C.emeraldText,
            fontFamily: SANS
          }}>
                <span>Message sent to </span><span>{selectedTeamMember.name}</span>
              </p>
            </motion.div> : <GoldBtn onClick={() => {
          if (messageText.trim()) setMessageSent(true);
        }} disabled={!messageText.trim()} className="w-full py-4 flex items-center justify-center gap-2" style={{
          opacity: messageText.trim() ? 1 : 0.5
        }}>
              <MessageSquare size={15} /><span>Send Message</span>
            </GoldBtn>}
        </div>
      </BottomSheet>;
  };

  // ─── MODAL: ASSIGN TASK ───────────────────────────────────────────────────
  const renderAssignTask = () => {
    if (!selectedTeamMember) return null;
    const TASK_TEMPLATES = [{
      id: 'tt-1',
      title: 'Inspect Unit HVAC',
      desc: 'Full HVAC inspection and filter replacement.',
      priority: 'High'
    }, {
      id: 'tt-2',
      title: 'Lobby Cleaning Audit',
      desc: 'Verify cleanliness standards in all common areas.',
      priority: 'Low'
    }, {
      id: 'tt-3',
      title: 'Lease Document Review',
      desc: 'Review and countersign pending lease agreements.',
      priority: 'Medium'
    }];
    const PRIORITIES = [{
      id: 'p-1',
      label: 'High',
      color: C.roseText,
      bg: C.roseBg,
      border: C.roseBorder
    }, {
      id: 'p-2',
      label: 'Medium',
      color: C.amberText,
      bg: C.amberBg,
      border: C.amberBorder
    }, {
      id: 'p-3',
      label: 'Low',
      color: C.skyText,
      bg: C.skyBg,
      border: C.skyBorder
    }];
    return <BottomSheet open={activeModal === 'assign-task'} onClose={() => {
      setActiveModal('team-detail');
      setTaskAssigned(false);
    }} title="Assign Task">
        <div className="p-5 space-y-4">
          <div className="flex items-center gap-3 px-4 py-3 rounded-2xl" style={{
          background: C.heroGrad,
          border: `1px solid ${C.goldBorder}`,
          transition: 'background 0.4s'
        }}>
            <div className="w-10 h-10 rounded-xl overflow-hidden flex-shrink-0" style={{
            border: `1.5px solid rgba(212,175,106,0.3)`
          }}>
              <img src={selectedTeamMember.avatar} alt={`${selectedTeamMember.name} avatar`} className="w-full h-full" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[10px] font-semibold tracking-[0.15em] uppercase mb-0.5" style={{
              color: C.sienna,
              fontFamily: SANS
            }}>Assigning to</p>
              <p className="text-sm font-semibold" style={{
              color: C.espresso,
              fontFamily: SERIF,
              transition: 'color 0.4s'
            }}>{selectedTeamMember.name}</p>
              <p className="text-[11px]" style={{
              color: C.sienna,
              fontFamily: SANS
            }}>{selectedTeamMember.role}</p>
            </div>
            <div className="text-center">
              <p className="text-xs font-bold" style={{
              color: C.amberText,
              fontFamily: SANS
            }}>{selectedTeamMember.assignedTasks}</p>
              <p className="text-[9px]" style={{
              color: C.sienna,
              fontFamily: SANS
            }}>active</p>
            </div>
          </div>

          <div>
            <p className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-2.5" style={{
            color: C.sienna,
            fontFamily: SANS
          }}>Templates</p>
            <div className="flex flex-col gap-2">
              {TASK_TEMPLATES.map(tt => <button key={tt.id} onClick={() => {
              setTaskTitle(tt.title);
              setTaskDesc(tt.desc);
              setTaskPriority(tt.priority);
            }} className="text-left px-4 py-3 rounded-xl transition-all" style={taskTitle === tt.title ? {
              background: C.goldBg,
              border: `1px solid ${C.goldBorder}`
            } : {
              background: C.card,
              border: `1px solid ${C.border}`,
              transition: 'background 0.4s'
            }}>
                  <p className="text-xs font-semibold" style={{
                color: taskTitle === tt.title ? C.gold : C.espresso,
                fontFamily: SANS,
                transition: 'color 0.4s'
              }}>{tt.title}</p>
                  <p className="text-[10px] mt-0.5" style={{
                color: C.sienna,
                fontFamily: SANS
              }}>{tt.desc}</p>
                </button>)}
            </div>
          </div>

          <div>
            <label className="text-[10px] font-semibold tracking-[0.2em] uppercase block mb-1.5" style={{
            color: C.sienna,
            fontFamily: SANS
          }}>Task Title</label>
            <input type="text" value={taskTitle} onChange={e => setTaskTitle(e.target.value)} placeholder="e.g. Inspect rooftop plumbing" className="w-full px-4 py-3 rounded-xl text-sm outline-none" style={{
            background: C.card,
            border: `1px solid ${C.border}`,
            color: C.espresso,
            fontFamily: SANS,
            transition: 'background 0.4s, border-color 0.4s'
          }} />
          </div>

          <div>
            <label className="text-[10px] font-semibold tracking-[0.2em] uppercase block mb-1.5" style={{
            color: C.sienna,
            fontFamily: SANS
          }}>Description</label>
            <textarea rows={2} value={taskDesc} onChange={e => setTaskDesc(e.target.value)} placeholder="Describe what needs to be done…" className="w-full px-4 py-3 rounded-xl text-sm outline-none resize-none" style={{
            background: C.card,
            border: `1px solid ${C.border}`,
            color: C.espresso,
            fontFamily: SANS,
            transition: 'background 0.4s, border-color 0.4s'
          }} />
          </div>

          <div className="flex gap-3">
            <div className="flex-1">
              <label className="text-[10px] font-semibold tracking-[0.2em] uppercase block mb-1.5" style={{
              color: C.sienna,
              fontFamily: SANS
            }}>Due Date</label>
              <input type="date" value={taskDue} onChange={e => setTaskDue(e.target.value)} className="w-full px-3 py-3 rounded-xl text-sm outline-none" style={{
              background: C.card,
              border: `1px solid ${C.border}`,
              color: C.espresso,
              fontFamily: SANS,
              transition: 'background 0.4s, border-color 0.4s'
            }} />
            </div>
            <div className="flex-1">
              <label className="text-[10px] font-semibold tracking-[0.2em] uppercase block mb-1.5" style={{
              color: C.sienna,
              fontFamily: SANS
            }}>Priority</label>
              <div className="flex gap-1.5">
                {PRIORITIES.map(p => <button key={p.id} onClick={() => setTaskPriority(p.label)} className="flex-1 py-2.5 rounded-xl text-[10px] font-bold" style={taskPriority === p.label ? {
                background: p.bg,
                color: p.color,
                border: `1px solid ${p.border}`,
                fontFamily: SANS
              } : {
                background: C.card,
                color: C.sienna,
                border: `1px solid ${C.border}`,
                fontFamily: SANS,
                transition: 'background 0.4s'
              }}>{p.label}</button>)}
              </div>
            </div>
          </div>

          {taskAssigned ? <motion.div initial={{
          opacity: 0,
          y: 8
        }} animate={{
          opacity: 1,
          y: 0
        }} className="flex items-center gap-3 px-4 py-3.5 rounded-xl" style={{
          background: C.emeraldBg,
          border: `1px solid ${C.emeraldBorder}`
        }}>
              <CheckCircle2 size={16} style={{
            color: C.emeraldText,
            flexShrink: 0
          }} />
              <p className="text-sm font-semibold" style={{
            color: C.emeraldText,
            fontFamily: SANS
          }}>
                <span>Task assigned to </span><span>{selectedTeamMember.name}</span>
              </p>
            </motion.div> : <GoldBtn onClick={() => {
          if (taskTitle.trim()) setTaskAssigned(true);
        }} disabled={!taskTitle.trim()} className="w-full py-4 flex items-center justify-center gap-2" style={{
          opacity: taskTitle.trim() ? 1 : 0.5
        }}>
              <Calendar size={15} /><span>Assign Task</span>
            </GoldBtn>}
        </div>
      </BottomSheet>;
  };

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
      {renderTenantDetail()}
      {renderTenantLease()}
      {renderTenantPayments()}
      {renderTenantCommunication()}
      {renderTenantGuidelines()}
      {renderTeamDetail()}
      {renderMaintenanceDetail()}
      {renderAssignRequest()}
      {renderNotificationsModal()}
      {renderFiltersModal()}
      {renderPropertyBreakdown()}
      {renderAddTenant()}
      {renderAddTeam()}
      {renderMessageTeam()}
      {renderAssignTask()}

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
        <AnimatePresence mode="wait">
          {activeTab === 'overview' && renderOverview()}
          {activeTab === 'tenants' && renderTenants()}
          {activeTab === 'maintenance' && renderMaintenance()}
          {activeTab === 'team' && renderTeam()}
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