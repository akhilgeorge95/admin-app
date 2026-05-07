// Admin domain types extracted from AdminDashboard.tsx as part of action 06
// sub-2 (so style helpers can type their parameters without importing the
// monolith). Action 08 will round out the domain layer.

export type AdminTab = 'overview' | 'tenants' | 'maintenance' | 'team';

export type AdminModal =
  | 'tenant-detail'
  | 'tenant-lease'
  | 'tenant-payments'
  | 'tenant-communication'
  | 'team-detail'
  | 'maintenance-detail'
  | 'notifications'
  | 'add-tenant'
  | 'add-team'
  | 'filters'
  | 'property-breakdown'
  | 'message-team'
  | 'assign-task'
  | 'assign-request'
  | 'tenant-guidelines'
  | null;

export interface Tenant {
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

export interface LeaseAgreement {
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

export interface PaymentRecord {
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

export interface TeamMember {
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

export interface MaintenanceRequest {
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

export interface AdminNotification {
  id: string;
  title: string;
  description: string;
  time: string;
  type: 'alert' | 'payment' | 'maintenance' | 'team' | 'tenant';
  read: boolean;
}

export interface KpiCard {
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
