import React, { useState } from 'react';
import { Wrench, ChevronRight, Bell, Search, CheckCircle2, Clock, User, Phone, Mail, Star, Filter, Plus, X, Home, LogOut, Activity, Calendar, Shield, Menu, MessageSquare, Moon, Sun, Zap, Droplets, RefreshCw, Package, AlertCircle, Camera, ArrowUpRight, ArrowDownRight, ChevronDown, Edit2, MapPin, Hash, ListChecks, CheckCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../lib/utils';

// ─── TYPES ────────────────────────────────────────────────────────────────────
type MTTab = 'dashboard' | 'requests' | 'my-tasks' | 'profile';
type MTModal = 'request-detail' | 'notifications' | 'filters' | 'update-status' | 'add-note' | 'message-tenant' | 'performance' | null;
interface MTRequest {
  id: string;
  title: string;
  category: 'Electrical' | 'Plumbing' | 'General' | 'HVAC' | 'Security';
  priority: 'High' | 'Medium' | 'Low';
  status: 'Open' | 'In Progress' | 'Resolved' | 'Escalated';
  tenant: string;
  tenantPhone: string;
  unit: string;
  property: string;
  assignedTo: string;
  submittedDate: string;
  dueDate: string;
  description: string;
  notes: string[];
}
interface MTNotification {
  id: string;
  title: string;
  desc: string;
  time: string;
  type: 'alert' | 'assigned' | 'resolved' | 'message';
  read: boolean;
}

// ─── THEME ────────────────────────────────────────────────────────────────────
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
  overlayBg: 'rgba(0,0,0,0.72)',
  menuBg: '#2C1810',
  sheetBg: '#1A0E09'
};
const goldGrad = 'linear-gradient(135deg, #B46428 0%, #D4842E 50%, #9A4E1A 100%)';
const SERIF = "'Cinzel', 'Cormorant Garamond', Georgia, serif";
const SANS = "'Josefin Sans', 'DM Sans', system-ui, sans-serif";
const NUM = "'Josefin Sans', 'Jost', system-ui, sans-serif";

// ─── MOCK DATA ────────────────────────────────────────────────────────────────
const MT_MEMBER = {
  id: 'mt-me',
  name: 'Diego Reyes',
  role: 'Head of Maintenance',
  email: 'd.reyes@skyline.com',
  phone: '+1 (213) 555-0147',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Diego',
  department: 'Facilities',
  status: 'On Duty' as const,
  assignedTasks: 8,
  completedTasks: 142,
  rating: 4.9,
  joinDate: 'Feb 2019',
  specialty: 'HVAC & Electrical'
};
const ALL_REQUESTS: MTRequest[] = [{
  id: 'req-1',
  title: 'HVAC Unit Failure',
  category: 'HVAC',
  priority: 'High',
  status: 'Escalated',
  tenant: 'Sarah Jenkins',
  tenantPhone: '+1 (310) 555-0182',
  unit: 'Unit 402',
  property: 'Skyline Heights',
  assignedTo: 'Diego Reyes',
  submittedDate: 'Oct 24, 2023',
  dueDate: 'Oct 25, 2023',
  description: 'Central AC has stopped working entirely. Tenant reports the unit makes a loud noise before shutting off.',
  notes: ['Checked compressor – needs replacement part.', 'Part ordered, ETA 2 days.']
}, {
  id: 'req-2',
  title: 'Burst Pipe – Bathroom',
  category: 'Plumbing',
  priority: 'High',
  status: 'In Progress',
  tenant: 'Mark Liu',
  tenantPhone: '+1 (424) 555-0314',
  unit: 'Suite 18B',
  property: 'Marble Crest',
  assignedTo: 'Diego Reyes',
  submittedDate: 'Oct 23, 2023',
  dueDate: 'Oct 24, 2023',
  description: 'Water leak under the bathroom sink. Mold visible on cabinet floor.',
  notes: ['Pipe patched, monitoring for 24 hrs.']
}, {
  id: 'req-3',
  title: 'Lobby Light Fixtures',
  category: 'Electrical',
  priority: 'Medium',
  status: 'Open',
  tenant: 'Building Admin',
  tenantPhone: '+1 (213) 555-0100',
  unit: 'Common Area',
  property: 'Meridian Tower',
  assignedTo: 'Diego Reyes',
  submittedDate: 'Oct 22, 2023',
  dueDate: 'Oct 28, 2023',
  description: 'Two lobby ceiling light fixtures have gone out. Requires bulb replacement and wiring check.',
  notes: []
}, {
  id: 'req-4',
  title: 'WiFi Router Replacement',
  category: 'General',
  priority: 'Low',
  status: 'Open',
  tenant: 'Tom Bradley',
  tenantPhone: '+1 (310) 555-0221',
  unit: 'Unit 6A',
  property: 'Meridian Tower',
  assignedTo: 'Diego Reyes',
  submittedDate: 'Oct 21, 2023',
  dueDate: 'Nov 2, 2023',
  description: 'In-unit WiFi router provided by management has stopped connecting since last firmware update.',
  notes: []
}, {
  id: 'req-5',
  title: 'Gate Access Card Issue',
  category: 'Security',
  priority: 'Medium',
  status: 'Resolved',
  tenant: 'Ana Reyes',
  tenantPhone: '+1 (323) 555-0499',
  unit: 'Villa 3',
  property: 'Azure Palms',
  assignedTo: 'Diego Reyes',
  submittedDate: 'Oct 19, 2023',
  dueDate: 'Oct 21, 2023',
  description: 'Tenant unable to access parking gate. Card reader not responding.',
  notes: ['Card reader replaced and tested successfully.']
}, {
  id: 'req-6',
  title: 'Elevator Maintenance',
  category: 'General',
  priority: 'High',
  status: 'In Progress',
  tenant: 'Building Admin',
  tenantPhone: '+1 (213) 555-0100',
  unit: 'Common Area',
  property: 'Skyline Heights',
  assignedTo: 'Diego Reyes',
  submittedDate: 'Oct 20, 2023',
  dueDate: 'Oct 27, 2023',
  description: 'Elevator B has intermittent door-close failures. Needs full inspection.',
  notes: ['Door sensor replaced, motor lubricated.']
}];
const MT_NOTIFICATIONS: MTNotification[] = [{
  id: 'mn-1',
  title: 'New Task Assigned',
  desc: 'HVAC unit failure in Unit 402 – High priority.',
  time: '5m ago',
  type: 'assigned',
  read: false
}, {
  id: 'mn-2',
  title: 'Reminder: Due Today',
  desc: 'Burst Pipe – Suite 18B is due today.',
  time: '1h ago',
  type: 'alert',
  read: false
}, {
  id: 'mn-3',
  title: 'Message from Admin',
  desc: 'Can you check in on Unit 402 today?',
  time: '2h ago',
  type: 'message',
  read: false
}, {
  id: 'mn-4',
  title: 'Task Resolved',
  desc: 'Gate Access Card Issue marked resolved.',
  time: 'Yesterday',
  type: 'resolved',
  read: true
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
export const MaintenanceTeamApp = () => {
  const [isDark, setIsDark] = useState(false);
  const C = isDark ? DARK : LIGHT;
  const [activeTab, setActiveTab] = useState<MTTab>('dashboard');
  const [activeModal, setActiveModal] = useState<MTModal>(null);
  const [selectedRequest, setSelectedRequest] = useState<MTRequest | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [filterPriority, setFilterPriority] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [noteText, setNoteText] = useState('');
  const [noteSaved, setNoteSaved] = useState(false);
  const [messageText, setMessageText] = useState('');
  const [messageSent, setMessageSent] = useState(false);
  const [newStatus, setNewStatus] = useState('');
  const [statusUpdated, setStatusUpdated] = useState(false);
  const unreadCount = MT_NOTIFICATIONS.filter(n => !n.read).length;
  const myRequests = ALL_REQUESTS.filter(r => r.assignedTo === MT_MEMBER.name);
  const openCount = myRequests.filter(r => r.status === 'Open').length;
  const inProgressCount = myRequests.filter(r => r.status === 'In Progress').length;
  const escalatedCount = myRequests.filter(r => r.status === 'Escalated').length;
  const resolvedCount = myRequests.filter(r => r.status === 'Resolved').length;
  const cardStyle: React.CSSProperties = {
    background: C.card,
    border: `1px solid ${C.border}`,
    boxShadow: C.cardShadow,
    transition: 'background 0.4s, border-color 0.4s'
  };
  const openModal = (modal: MTModal) => {
    setIsMenuOpen(false);
    setActiveModal(modal);
  };
  const closeModal = () => {
    setActiveModal(null);
    setNoteText('');
    setNoteSaved(false);
    setMessageText('');
    setMessageSent(false);
    setNewStatus('');
    setStatusUpdated(false);
  };
  const priorityStyle = (p: MTRequest['priority']) => {
    if (p === 'High') return {
      bg: C.roseBg,
      color: C.roseText,
      border: C.roseBorder
    };
    if (p === 'Medium') return {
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
  const statusStyle = (s: MTRequest['status']) => {
    if (s === 'Resolved') return {
      bg: C.emeraldBg,
      color: C.emeraldText,
      border: C.emeraldBorder
    };
    if (s === 'In Progress') return {
      bg: C.skyBg,
      color: C.skyText,
      border: C.skyBorder
    };
    if (s === 'Escalated') return {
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
  const categoryIcon = (cat: MTRequest['category']) => {
    const p = {
      size: 15
    };
    if (cat === 'Electrical') return <Zap {...p} />;
    if (cat === 'Plumbing') return <Droplets {...p} />;
    if (cat === 'HVAC') return <RefreshCw {...p} />;
    if (cat === 'Security') return <Shield {...p} />;
    return <Wrench {...p} />;
  };

  // ─── SUB-COMPONENTS ──────────────────────────────────────────────────────
  const Badge = ({
    children,
    bg,
    color,
    border
  }: {
    children: React.ReactNode;
    bg: string;
    color: string;
    border: string;
  }) => <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold tracking-wide border" style={{
    background: bg,
    color,
    borderColor: border,
    fontFamily: SANS
  }}>{children}</span>;
  const GoldBtn = ({
    children,
    onClick,
    className,
    style,
    disabled
  }: {
    children: React.ReactNode;
    onClick?: () => void;
    className?: string;
    style?: React.CSSProperties;
    disabled?: boolean;
  }) => <button onClick={onClick} disabled={disabled} className={cn('px-5 py-3 rounded-xl text-sm font-semibold tracking-wide transition-all active:scale-[0.97]', className)} style={{
    background: goldGrad,
    color: '#FAF7F2',
    fontFamily: SANS,
    letterSpacing: '0.03em',
    ...style
  }}>{children}</button>;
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
          <div className="flex justify-center pt-3 pb-1 flex-shrink-0"><div className="w-10 h-1 rounded-full" style={{
            background: C.border
          }} /></div>
          <div className="flex items-center justify-between px-6 pt-3 pb-4 flex-shrink-0" style={{
          borderBottom: `1px solid ${C.borderLight}`
        }}>
            <h2 className="text-lg font-semibold" style={{
            fontFamily: SERIF,
            color: C.espresso,
            letterSpacing: '-0.01em'
          }}>{title}</h2>
            <button onClick={onClose} className="p-2 rounded-full" style={{
            background: C.elevated,
            color: C.umber
          }}><X size={16} /></button>
          </div>
          <div className="overflow-y-auto flex-1">{children}</div>
        </motion.div>
      </div>}
    </AnimatePresence>;

  // ─── DASHBOARD TAB ────────────────────────────────────────────────────────
  const renderDashboard = () => {
    const statTiles = [{
      id: 'st-1',
      label: 'Open',
      count: openCount,
      color: C.amberText,
      bg: C.amberBg,
      border: C.amberBorder,
      filter: 'Open'
    }, {
      id: 'st-2',
      label: 'Active',
      count: inProgressCount,
      color: C.skyText,
      bg: C.skyBg,
      border: C.skyBorder,
      filter: 'In Progress'
    }, {
      id: 'st-3',
      label: 'Urgent',
      count: escalatedCount,
      color: C.roseText,
      bg: C.roseBg,
      border: C.roseBorder,
      filter: 'Escalated'
    }, {
      id: 'st-4',
      label: 'Done',
      count: resolvedCount,
      color: C.emeraldText,
      bg: C.emeraldBg,
      border: C.emeraldBorder,
      filter: 'Resolved'
    }];
    const urgentRequests = myRequests.filter(r => r.status === 'Escalated' || r.priority === 'High').slice(0, 3);
    const completionRate = Math.round(resolvedCount / myRequests.length * 100);
    return <motion.div key="dashboard" variants={fadeIn} initial="hidden" animate="visible" exit="exit" className="space-y-5 pb-28">
      {/* Hero */}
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
          }}>Maintenance Portal</p>
          <h1 className="text-[26px] font-bold leading-tight" style={{
            fontFamily: SERIF,
            color: C.espresso,
            letterSpacing: '-0.01em',
            transition: 'color 0.4s'
          }}>Good Morning, Diego</h1>
          <p className="text-xs mt-0.5" style={{
            color: C.sienna,
            fontFamily: SANS
          }}>
            <span>Monday, Oct 27, 2023</span><span> · </span><span>Skyline Heights Group</span>
          </p>
        </motion.div>
      </section>

      {/* Status Tiles */}
      <section className="px-5">
        <div className="grid grid-cols-4 gap-2">
          {statTiles.map((s, i) => {
            const isActive = statusFilter === s.filter;
            return <motion.button key={s.id} custom={i} variants={scaleIn} initial="hidden" animate="visible" onClick={() => {
              setStatusFilter(isActive ? 'All' : s.filter);
              setActiveTab('requests');
            }} whileTap={{
              scale: 0.92
            }} className="rounded-xl p-2.5 text-center relative" style={{
              background: isActive ? `${s.color}22` : s.bg,
              border: `${isActive ? '2px' : '1px'} solid ${isActive ? s.color : s.border}`,
              transition: 'background 0.3s'
            }}>
              <p className="text-xl font-bold" style={{
                fontFamily: NUM,
                color: s.color
              }}>{s.count}</p>
              <p className="text-[9px] font-semibold" style={{
                color: s.color,
                fontFamily: SANS,
                opacity: 0.85
              }}>{s.label}</p>
            </motion.button>;
          })}
        </div>
      </section>

      {/* Performance Card */}
      <section className="px-5">
        <motion.button custom={0} variants={fadeUp} initial="hidden" animate="visible" onClick={() => openModal('performance')} className="w-full text-left rounded-3xl p-5 relative overflow-hidden" style={{
          background: C.heroGrad,
          border: `1px solid ${C.goldBorder}`,
          boxShadow: isDark ? '0 4px 24px rgba(0,0,0,0.4)' : '0 4px 24px rgba(184,146,74,0.10)',
          transition: 'background 0.4s'
        }}>
          <div className="absolute -top-10 -right-10 w-36 h-36 rounded-full" style={{
            background: 'radial-gradient(circle, rgba(212,175,106,0.10) 0%, transparent 70%)'
          }} />
          <div className="absolute top-0 left-8 right-8 h-px" style={{
            background: 'linear-gradient(90deg, transparent, rgba(212,175,106,0.4), transparent)'
          }} />
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.2em] uppercase" style={{
                  color: C.umber,
                  fontFamily: SANS
                }}>My Performance</p>
                <p className="text-[10px]" style={{
                  color: C.gold,
                  fontFamily: SANS
                }}>October 2023</p>
              </div>
              <div className="p-2.5 rounded-xl" style={{
                background: 'rgba(212,146,74,0.1)',
                border: '1px solid rgba(212,146,74,0.2)'
              }}>
                <Activity size={17} style={{
                  color: C.gold
                }} />
              </div>
            </div>
            <div className="flex items-end gap-4 mb-4">
              <div>
                <p className="text-3xl font-bold leading-none" style={{
                  fontFamily: NUM,
                  color: C.espresso,
                  transition: 'color 0.4s'
                }}>{MT_MEMBER.completedTasks}</p>
                <p className="text-xs mt-1" style={{
                  color: C.sienna,
                  fontFamily: SANS
                }}>Total Completed</p>
              </div>
              <div className="flex items-center gap-1 mb-1" style={{
                color: C.emeraldText
              }}>
                <ArrowUpRight size={13} />
                <span className="text-xs font-semibold" style={{
                  fontFamily: SANS
                }}>+12 this month</span>
              </div>
            </div>
            {/* Progress bars */}
            <div className="space-y-2">
              {[{
                label: 'Completion Rate',
                value: completionRate,
                color: C.emeraldText,
                bg: C.emeraldBg
              }, {
                label: 'On-Time Delivery',
                value: 87,
                color: C.gold,
                bg: C.goldBg
              }].map((bar, i) => <div key={`bar-${i}`}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-medium" style={{
                    color: C.sienna,
                    fontFamily: SANS
                  }}>{bar.label}</span>
                  <span className="text-[10px] font-bold" style={{
                    color: bar.color,
                    fontFamily: NUM
                  }}>{bar.value}%</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden" style={{
                  background: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'
                }}>
                  <motion.div className="h-full rounded-full" initial={{
                    width: 0
                  }} animate={{
                    width: `${bar.value}%`
                  }} transition={{
                    duration: 1.1,
                    delay: 0.3 + i * 0.15,
                    ease: [0.22, 1, 0.36, 1]
                  }} style={{
                    background: bar.color
                  }} />
                </div>
              </div>)}
            </div>
            {/* Mini bar chart */}
            <div className="mt-4">
              <p className="text-[9px] font-semibold tracking-[0.15em] uppercase mb-2" style={{
                color: C.sienna,
                fontFamily: SANS
              }}>Weekly Tasks Resolved</p>
              <div className="flex items-end gap-1.5 h-7">
                {[60, 80, 55, 90, 70, 95, 75].map((h, i) => <div key={`wbar-${i}`} className="flex-1 rounded-sm" style={{
                  height: `${h}%`,
                  background: i === 6 ? goldGrad : `rgba(184,146,74,${isDark ? 0.25 : 0.2})`,
                  transition: 'background 0.4s'
                }} />)}
              </div>
              <div className="flex justify-between mt-1">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => <span key={d} className="text-[8px] font-medium" style={{
                  color: C.sienna,
                  fontFamily: SANS
                }}>{d}</span>)}
              </div>
            </div>
            <div className="flex items-center gap-1 mt-3 pt-3" style={{
              borderTop: `1px solid ${C.goldBorder}`
            }}>
              <Star size={11} style={{
                color: C.gold
              }} />
              <span className="text-[11px] font-bold" style={{
                color: C.gold,
                fontFamily: NUM
              }}>{MT_MEMBER.rating}</span>
              <span className="text-[10px]" style={{
                color: C.sienna,
                fontFamily: SANS
              }}> resident rating</span>
            </div>
            {/* CTA */}
            <div className="flex items-center justify-between mt-3 pt-3" style={{
              borderTop: `1px solid ${C.goldBorder}`
            }}>
              <span className="text-[10px] font-semibold" style={{
                color: C.sienna,
                fontFamily: SANS
              }}>Tap to view full report</span>
              <div className="flex items-center gap-1" style={{
                color: C.gold
              }}>
                <span className="text-[10px] font-bold" style={{
                  fontFamily: SANS
                }}>View Details</span>
                <ChevronRight size={11} />
              </div>
            </div>
          </div>
        </motion.button>
      </section>

      {/* Urgent Requests */}
      <section className="px-5">
        <div className="flex items-center justify-between mb-3">
          <p className="text-[10px] font-semibold tracking-[0.25em] uppercase" style={{
            color: C.sienna,
            fontFamily: SANS
          }}>Needs Attention</p>
          <motion.button onClick={() => setActiveTab('requests')} className="text-[11px] font-semibold flex items-center gap-1" style={{
            color: C.gold,
            fontFamily: SANS
          }} whileTap={{
            scale: 0.93
          }}>
            <span>View All</span><ChevronRight size={11} />
          </motion.button>
        </div>
        <div className="space-y-2.5">
          {urgentRequests.map((req, i) => {
            const ps = priorityStyle(req.priority);
            const rs = statusStyle(req.status);
            return <motion.button key={req.id} custom={i} variants={fadeUp} initial="hidden" animate="visible" onClick={() => {
              setSelectedRequest(req);
              openModal('request-detail');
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
                  }}><span>{req.unit}</span><span> · </span><span>{req.property}</span></p>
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

      {/* Quick Info */}
      <section className="px-5">
        <p className="text-[10px] font-semibold tracking-[0.25em] uppercase mb-3" style={{
          color: C.sienna,
          fontFamily: SANS
        }}>Today at a Glance</p>
        <div className="rounded-2xl overflow-hidden" style={cardStyle}>
          {[{
            id: 'gl-1',
            label: 'Specialty',
            value: MT_MEMBER.specialty,
            icon: <Wrench size={13} />
          }, {
            id: 'gl-2',
            label: 'Active Tasks',
            value: `${MT_MEMBER.assignedTasks} assigned`,
            icon: <Activity size={13} />
          }, {
            id: 'gl-3',
            label: 'Department',
            value: MT_MEMBER.department,
            icon: <Hash size={13} />
          }].map((item, i) => <div key={item.id} className="flex items-center gap-3 px-4 py-3.5" style={{
            borderBottom: i < 2 ? `1px solid ${C.borderLight}` : 'none'
          }}>
            <div className="p-2 rounded-xl flex-shrink-0" style={{
              background: C.goldBg,
              color: C.gold
            }}>{item.icon}</div>
            <div>
              <p className="text-[10px] font-semibold" style={{
                color: C.sienna,
                fontFamily: SANS
              }}>{item.label}</p>
              <p className="text-sm font-medium" style={{
                color: C.espresso,
                fontFamily: SANS,
                transition: 'color 0.4s'
              }}>{item.value}</p>
            </div>
          </div>)}
        </div>
      </section>
    </motion.div>;
  };

  // ─── REQUESTS TAB ─────────────────────────────────────────────────────────
  const renderRequests = () => {
    const statusTiles = [{
      id: 'sc-1',
      label: 'Open',
      color: C.amberText,
      bg: C.amberBg,
      border: C.amberBorder,
      filter: 'Open',
      count: openCount
    }, {
      id: 'sc-2',
      label: 'Active',
      color: C.skyText,
      bg: C.skyBg,
      border: C.skyBorder,
      filter: 'In Progress',
      count: inProgressCount
    }, {
      id: 'sc-3',
      label: 'Urgent',
      color: C.roseText,
      bg: C.roseBg,
      border: C.roseBorder,
      filter: 'Escalated',
      count: escalatedCount
    }, {
      id: 'sc-4',
      label: 'Done',
      color: C.emeraldText,
      bg: C.emeraldBg,
      border: C.emeraldBorder,
      filter: 'Resolved',
      count: resolvedCount
    }];
    const filtered = myRequests.filter(r => {
      const sMatch = statusFilter === 'All' || r.status === statusFilter;
      const fMatch = filterStatus === 'All' || r.status === filterStatus;
      const pMatch = filterPriority === 'All' || r.priority === filterPriority;
      const qMatch = r.title.toLowerCase().includes(searchQuery.toLowerCase()) || r.tenant.toLowerCase().includes(searchQuery.toLowerCase());
      return sMatch && fMatch && pMatch && qMatch;
    });
    return <motion.div key="requests" variants={fadeIn} initial="hidden" animate="visible" exit="exit" className="pb-28">
      <div className="px-5 pt-6 pb-4">
        <h2 className="text-[26px] font-bold mb-1" style={{
          fontFamily: SERIF,
          color: C.espresso,
          letterSpacing: '-0.01em',
          transition: 'color 0.4s'
        }}>My Requests</h2>
        <p className="text-xs" style={{
          color: C.sienna,
          fontFamily: SANS
        }}>All maintenance tasks assigned to you</p>

        {/* Status Filter Tiles */}
        <div className="grid grid-cols-4 gap-2 mt-4">
          {statusTiles.map((s, i) => {
            const isActive = statusFilter === s.filter;
            return <motion.button key={s.id} custom={i} variants={scaleIn} initial="hidden" animate="visible" onClick={() => setStatusFilter(isActive ? 'All' : s.filter)} whileTap={{
              scale: 0.92
            }} className="rounded-xl p-2.5 text-center relative" style={{
              background: isActive ? `${s.color}22` : s.bg,
              border: `${isActive ? '2px' : '1px'} solid ${isActive ? s.color : s.border}`,
              transition: 'background 0.3s, border-color 0.3s'
            }}>
              {isActive && <motion.div layoutId="reqStatusDot" className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full border-2" style={{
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

        {statusFilter !== 'All' && <motion.div initial={{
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
          <button onClick={() => setStatusFilter('All')} className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold" style={{
            background: C.goldBg,
            color: C.gold,
            border: `1px solid ${C.goldBorder}`,
            fontFamily: SANS
          }}>
            <span>{statusFilter}</span><X size={9} />
          </button>
        </motion.div>}

        {/* Search + Filter */}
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
          <motion.button onClick={() => openModal('filters')} whileTap={{
            scale: 0.9
          }} className="p-3 rounded-xl" style={{
            background: filterPriority !== 'All' ? C.goldBg : C.card,
            border: `1px solid ${filterPriority !== 'All' ? C.goldBorder : C.border}`,
            color: filterPriority !== 'All' ? C.gold : C.sienna,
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
          <CheckCheck size={28} style={{
            color: C.emeraldText,
            margin: '0 auto 12px'
          }} />
          <p className="text-sm font-semibold" style={{
            color: C.espresso,
            fontFamily: SERIF,
            transition: 'color 0.4s'
          }}>All clear!</p>
          <p className="text-xs mt-1" style={{
            color: C.sienna,
            fontFamily: SANS
          }}>No requests in this category</p>
        </motion.div>}
        {filtered.map((req, i) => {
          const ps = priorityStyle(req.priority);
          const rs = statusStyle(req.status);
          return <motion.button key={req.id} custom={i} variants={slideInLeft} initial="hidden" animate="visible" onClick={() => {
            setSelectedRequest(req);
            openModal('request-detail');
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
                }}><span>{req.unit}</span><span> · </span><span>{req.property}</span></p>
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
                    color: req.status === 'Resolved' ? C.emeraldText : C.roseText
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
    </motion.div>;
  };

  // ─── MY TASKS TAB ─────────────────────────────────────────────────────────
  const renderMyTasks = () => {
    const taskGroups = [{
      id: 'tg-1',
      label: 'Urgent',
      requests: myRequests.filter(r => r.status === 'Escalated'),
      color: C.roseText,
      bg: C.roseBg,
      border: C.roseBorder
    }, {
      id: 'tg-2',
      label: 'In Progress',
      requests: myRequests.filter(r => r.status === 'In Progress'),
      color: C.skyText,
      bg: C.skyBg,
      border: C.skyBorder
    }, {
      id: 'tg-3',
      label: 'Open',
      requests: myRequests.filter(r => r.status === 'Open'),
      color: C.amberText,
      bg: C.amberBg,
      border: C.amberBorder
    }, {
      id: 'tg-4',
      label: 'Resolved',
      requests: myRequests.filter(r => r.status === 'Resolved'),
      color: C.emeraldText,
      bg: C.emeraldBg,
      border: C.emeraldBorder
    }];
    return <motion.div key="my-tasks" variants={fadeIn} initial="hidden" animate="visible" exit="exit" className="pb-28">
      <div className="px-5 pt-6 pb-4">
        <h2 className="text-[26px] font-bold mb-1" style={{
          fontFamily: SERIF,
          color: C.espresso,
          letterSpacing: '-0.01em',
          transition: 'color 0.4s'
        }}>Task Board</h2>
        <p className="text-xs" style={{
          color: C.sienna,
          fontFamily: SANS
        }}>Your work organised by status</p>

        {/* Summary row */}
        <div className="flex items-center gap-3 mt-4 px-4 py-3 rounded-2xl" style={{
          background: C.heroGrad,
          border: `1px solid ${C.goldBorder}`,
          transition: 'background 0.4s'
        }}>
          <div className="w-11 h-11 rounded-xl overflow-hidden flex-shrink-0" style={{
            border: `1.5px solid rgba(212,175,106,0.3)`
          }}>
            <img src={MT_MEMBER.avatar} alt={`${MT_MEMBER.name} avatar`} className="w-full h-full" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold" style={{
              color: C.espresso,
              fontFamily: SERIF,
              transition: 'color 0.4s'
            }}>{MT_MEMBER.name}</p>
            <p className="text-xs" style={{
              color: C.sienna,
              fontFamily: SANS
            }}>{MT_MEMBER.role}</p>
          </div>
          <div className="text-right">
            <p className="text-xl font-bold" style={{
              fontFamily: NUM,
              color: C.gold
            }}>{myRequests.length}</p>
            <p className="text-[9px]" style={{
              color: C.sienna,
              fontFamily: SANS
            }}>total tasks</p>
          </div>
        </div>
      </div>

      <div className="px-5 space-y-5">
        {taskGroups.map((group, gi) => group.requests.length > 0 && <div key={group.id}>
          <div className="flex items-center gap-2 mb-2.5">
            <div className="w-2 h-2 rounded-full flex-shrink-0" style={{
              background: group.color
            }} />
            <p className="text-[10px] font-bold tracking-[0.2em] uppercase" style={{
              color: group.color,
              fontFamily: SANS
            }}>{group.label}</p>
            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full" style={{
              background: group.bg,
              color: group.color,
              border: `1px solid ${group.border}`,
              fontFamily: NUM
            }}>{group.requests.length}</span>
          </div>
          <div className="space-y-2.5">
            {group.requests.map((req, i) => {
              const ps = priorityStyle(req.priority);
              return <motion.button key={req.id} custom={gi * 4 + i} variants={fadeUp} initial="hidden" animate="visible" onClick={() => {
                setSelectedRequest(req);
                openModal('request-detail');
              }} className="w-full text-left rounded-2xl p-4" style={cardStyle} whileTap={{
                scale: 0.99
              }}>
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl flex-shrink-0" style={{
                    background: ps.bg,
                    color: ps.color,
                    border: `1px solid ${ps.border}`
                  }}>{categoryIcon(req.category)}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold leading-snug" style={{
                        color: C.espresso,
                        fontFamily: SERIF,
                        transition: 'color 0.4s'
                      }}>{req.title}</p>
                      <Badge bg={ps.bg} color={ps.color} border={ps.border}>{req.priority}</Badge>
                    </div>
                    <p className="text-xs mt-0.5" style={{
                      color: C.sienna,
                      fontFamily: SANS
                    }}><span>{req.unit}</span><span> · </span><span>{req.property}</span></p>
                    <div className="flex items-center justify-between mt-2.5 pt-2" style={{
                      borderTop: `1px solid ${C.borderLight}`
                    }}>
                      <div className="flex items-center gap-1" style={{
                        color: C.sienna
                      }}>
                        <User size={9} />
                        <span className="text-[10px]" style={{
                          fontFamily: SANS
                        }}>{req.tenant}</span>
                      </div>
                      <div className="flex items-center gap-1" style={{
                        color: C.sienna
                      }}>
                        <Calendar size={9} />
                        <span className="text-[10px]" style={{
                          fontFamily: SANS
                        }}>Due {req.dueDate}</span>
                      </div>
                      {req.notes.length > 0 && <div className="ml-auto flex items-center gap-1" style={{
                        color: C.gold
                      }}>
                        <MessageSquare size={9} />
                        <span className="text-[10px]" style={{
                          fontFamily: NUM
                        }}>{req.notes.length}</span>
                      </div>}
                    </div>
                  </div>
                  <ChevronRight size={12} style={{
                    color: C.sienna,
                    opacity: 0.4,
                    flexShrink: 0
                  }} />
                </div>
              </motion.button>;
            })}
          </div>
        </div>)}
      </div>
    </motion.div>;
  };

  // ─── PROFILE TAB ──────────────────────────────────────────────────────────
  const renderProfile = () => {
    const completionRate = Math.round(resolvedCount / myRequests.length * 100);
    const monthlyStats = [{
      id: 'ms-1',
      label: 'Completed',
      value: `${MT_MEMBER.completedTasks}`,
      color: C.emeraldText,
      bg: C.emeraldBg,
      border: C.emeraldBorder
    }, {
      id: 'ms-2',
      label: 'Active',
      value: `${MT_MEMBER.assignedTasks}`,
      color: C.amberText,
      bg: C.amberBg,
      border: C.amberBorder
    }, {
      id: 'ms-3',
      label: 'Rating',
      value: `${MT_MEMBER.rating}`,
      color: C.gold,
      bg: C.goldBg,
      border: C.goldBorder
    }];
    return <motion.div key="profile" variants={fadeIn} initial="hidden" animate="visible" exit="exit" className="pb-28">
      <div className="px-5 pt-6 pb-5">
        {/* Profile Hero */}
        <motion.div custom={0} variants={fadeUp} initial="hidden" animate="visible" className="rounded-3xl p-5 relative overflow-hidden" style={{
          background: C.heroGrad,
          border: `1px solid ${C.goldBorder}`,
          transition: 'background 0.4s'
        }}>
          <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full" style={{
            background: 'radial-gradient(circle, rgba(212,175,106,0.10) 0%, transparent 70%)'
          }} />
          <div className="absolute top-0 left-8 right-8 h-px" style={{
            background: 'linear-gradient(90deg, transparent, rgba(212,175,106,0.4), transparent)'
          }} />
          <div className="relative z-10 flex items-center gap-4">
            <div className="w-18 h-18 rounded-2xl overflow-hidden flex-shrink-0" style={{
              width: 72,
              height: 72,
              border: '2px solid rgba(212,175,106,0.35)'
            }}>
              <img src={MT_MEMBER.avatar} alt={`${MT_MEMBER.name} avatar`} className="w-full h-full" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-0.5" style={{
                color: C.gold,
                fontFamily: SANS
              }}>{MT_MEMBER.department}</p>
              <h2 className="text-xl font-bold leading-snug" style={{
                fontFamily: SERIF,
                color: C.espresso,
                transition: 'color 0.4s'
              }}>{MT_MEMBER.name}</h2>
              <p className="text-xs mt-0.5" style={{
                color: C.umber,
                fontFamily: SANS
              }}>{MT_MEMBER.role}</p>
              <div className="flex items-center gap-1.5 mt-2">
                <div className="w-2 h-2 rounded-full" style={{
                  background: C.emeraldText
                }} />
                <span className="text-[10px]" style={{
                  fontFamily: SANS
                }}>On Duty</span>
                <span style={{
                  color: C.sienna
                }}>·</span>
                <span className="text-[10px]" style={{
                  color: C.sienna,
                  fontFamily: SANS
                }}>Since {MT_MEMBER.joinDate}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1.5 mt-4 px-3 py-2 rounded-xl" style={{
            background: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.6)',
            transition: 'background 0.4s'
          }}>
            <Star size={12} style={{
              color: C.gold
            }} />
            <span className="text-sm font-bold" style={{
              color: C.gold,
              fontFamily: NUM
            }}>{MT_MEMBER.rating}</span>
            <span className="text-xs" style={{
              color: C.sienna,
              fontFamily: SANS
            }}>· Resident Rating</span>
            <span className="mx-2" style={{
              color: C.border
            }}>·</span>
            <Wrench size={11} style={{
              color: C.sienna
            }} />
            <span className="text-xs" style={{
              color: C.sienna,
              fontFamily: SANS
            }}>{MT_MEMBER.specialty}</span>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-2.5 mt-4">
          {monthlyStats.map((s, i) => <motion.div key={s.id} custom={i} variants={scaleIn} initial="hidden" animate="visible" className="rounded-2xl p-3 text-center border" style={{
            background: s.bg,
            borderColor: s.border,
            transition: 'background 0.4s'
          }}>
            <p className="text-2xl font-bold" style={{
              fontFamily: NUM,
              color: s.color
            }}>{s.value}</p>
            <p className="text-[10px] mt-1" style={{
              color: s.color,
              fontFamily: SANS,
              opacity: 0.7
            }}>{s.label}</p>
          </motion.div>)}
        </div>

        {/* Completion rate */}
        <motion.div custom={1} variants={fadeUp} initial="hidden" animate="visible" className="mt-3 rounded-2xl p-4" style={{
          background: C.emeraldBg,
          border: `1px solid ${C.emeraldBorder}`,
          transition: 'background 0.4s'
        }}>
          <div className="flex items-center justify-between mb-2.5">
            <p className="text-sm font-semibold" style={{
              color: C.espresso,
              fontFamily: SERIF,
              transition: 'color 0.4s'
            }}>Completion Rate</p>
            <p className="text-2xl font-bold" style={{
              fontFamily: NUM,
              color: C.emeraldText
            }}>{completionRate}%</p>
          </div>
          <div className="h-2 rounded-full overflow-hidden" style={{
            background: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'
          }}>
            <motion.div className="h-full rounded-full" initial={{
              width: 0
            }} animate={{
              width: `${completionRate}%`
            }} transition={{
              duration: 1,
              ease: [0.22, 1, 0.36, 1]
            }} style={{
              background: C.emeraldText
            }} />
          </div>
          <p className="text-[10px] mt-1.5" style={{
            color: C.emeraldText,
            fontFamily: SANS,
            opacity: 0.7
          }}>Excellent standing</p>
        </motion.div>

        {/* Contact info */}
        <motion.div custom={2} variants={fadeUp} initial="hidden" animate="visible" className="mt-4 rounded-2xl overflow-hidden" style={cardStyle}>
          {[{
            id: 'pi-1',
            icon: <Mail size={14} />,
            label: 'Email',
            value: MT_MEMBER.email
          }, {
            id: 'pi-2',
            icon: <Phone size={14} />,
            label: 'Phone',
            value: MT_MEMBER.phone
          }, {
            id: 'pi-3',
            icon: <MapPin size={14} />,
            label: 'Department',
            value: MT_MEMBER.department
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
        </motion.div>

        {/* Sign out */}
        <motion.button custom={3} variants={fadeUp} initial="hidden" animate="visible" className="mt-4 w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-medium" style={{
          background: C.roseBg,
          color: C.roseText,
          border: `1px solid ${C.roseBorder}`,
          fontFamily: SANS
        }}>
          <LogOut size={15} /><span>Sign Out</span>
        </motion.button>
      </div>
    </motion.div>;
  };

  // ─── MODAL: REQUEST DETAIL ────────────────────────────────────────────────
  const renderRequestDetail = () => {
    if (!selectedRequest) return null;
    const ps = priorityStyle(selectedRequest.priority);
    const rs = statusStyle(selectedRequest.status);
    return <BottomSheet open={activeModal === 'request-detail'} onClose={closeModal} title="Request Detail">
      <div className="p-5 space-y-5">
        {/* Header card */}
        <div className="rounded-2xl p-5" style={{
          background: C.heroGrad,
          border: `1px solid ${C.goldBorder}`,
          transition: 'background 0.4s'
        }}>
          <div className="flex items-start justify-between gap-3 mb-3">
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl flex-shrink-0" style={{
                background: ps.bg,
                color: ps.color,
                border: `1px solid ${ps.border}`
              }}>{categoryIcon(selectedRequest.category)}</div>
              <h3 className="text-lg font-bold leading-tight flex-1" style={{
                fontFamily: SERIF,
                color: C.espresso,
                transition: 'color 0.4s'
              }}>{selectedRequest.title}</h3>
            </div>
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

        {/* Details */}
        <div className="rounded-2xl overflow-hidden" style={cardStyle}>
          {[{
            id: 'rd-1',
            icon: <User size={14} />,
            label: 'Tenant',
            value: selectedRequest.tenant
          }, {
            id: 'rd-2',
            icon: <Phone size={14} />,
            label: 'Contact',
            value: selectedRequest.tenantPhone
          }, {
            id: 'rd-3',
            icon: <MapPin size={14} />,
            label: 'Location',
            value: `${selectedRequest.unit} · ${selectedRequest.property}`
          }, {
            id: 'rd-4',
            icon: <Calendar size={14} />,
            label: 'Submitted',
            value: selectedRequest.submittedDate
          }, {
            id: 'rd-5',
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

        {/* Notes */}
        {selectedRequest.notes.length > 0 && <div>
          <p className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-2.5" style={{
            color: C.sienna,
            fontFamily: SANS
          }}>Field Notes</p>
          <div className="space-y-2">
            {selectedRequest.notes.map((note, i) => <div key={`note-${i}`} className="flex items-start gap-2.5 px-4 py-3 rounded-xl" style={{
              background: C.goldBg,
              border: `1px solid ${C.goldBorder}`
            }}>
              <CheckCircle2 size={13} style={{
                color: C.gold,
                flexShrink: 0,
                marginTop: 2
              }} />
              <p className="text-xs font-medium" style={{
                color: C.espresso,
                fontFamily: SANS,
                transition: 'color 0.4s'
              }}>{note}</p>
            </div>)}
          </div>
        </div>}

        {/* Actions */}
        <div className="grid grid-cols-2 gap-2.5">
          <button onClick={() => {
            setNewStatus('');
            setStatusUpdated(false);
            setActiveModal('update-status');
          }} className="flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold" style={{
            background: C.skyBg,
            color: C.skyText,
            border: `1px solid ${C.skyBorder}`,
            fontFamily: SANS
          }}>
            <Edit2 size={14} /><span>Update Status</span>
          </button>
          <GoldBtn onClick={() => {
            setNoteText('');
            setNoteSaved(false);
            setActiveModal('add-note');
          }} className="flex items-center justify-center gap-2 py-3 w-full">
            <MessageSquare size={14} /><span>Add Note</span>
          </GoldBtn>
        </div>

        <button onClick={() => {
          setMessageText('');
          setMessageSent(false);
          setActiveModal('message-tenant');
        }} className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold" style={{
          background: C.violetBg,
          color: C.violetText,
          border: `1px solid ${C.violetBorder}`,
          fontFamily: SANS
        }}>
          <Phone size={14} /><span>Contact Tenant</span>
        </button>

        {selectedRequest.status !== 'Resolved' && <GoldBtn onClick={closeModal} className="w-full flex items-center justify-center gap-2 py-3.5">
          <CheckCircle2 size={14} /><span>Mark as Resolved</span>
        </GoldBtn>}

        {selectedRequest.status !== 'Escalated' && selectedRequest.status !== 'Resolved' && <button className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium" style={{
          background: C.roseBg,
          color: C.roseText,
          border: `1px solid ${C.roseBorder}`,
          fontFamily: SANS
        }}>
          <AlertCircle size={14} /><span>Escalate to Admin</span>
        </button>}
      </div>
    </BottomSheet>;
  };

  // ─── MODAL: UPDATE STATUS ─────────────────────────────────────────────────
  const renderUpdateStatus = () => {
    if (!selectedRequest) return null;
    const statusOptions = [{
      id: 'so-1',
      label: 'Open',
      color: C.amberText,
      bg: C.amberBg,
      border: C.amberBorder
    }, {
      id: 'so-2',
      label: 'In Progress',
      color: C.skyText,
      bg: C.skyBg,
      border: C.skyBorder
    }, {
      id: 'so-3',
      label: 'Resolved',
      color: C.emeraldText,
      bg: C.emeraldBg,
      border: C.emeraldBorder
    }, {
      id: 'so-4',
      label: 'Escalated',
      color: C.roseText,
      bg: C.roseBg,
      border: C.roseBorder
    }];
    return <BottomSheet open={activeModal === 'update-status'} onClose={() => {
      setActiveModal('request-detail');
      setStatusUpdated(false);
    }} title="Update Status">
      <div className="p-5 space-y-4">
        {/* Request summary */}
        <div className="rounded-2xl p-4 flex items-start gap-3" style={{
          background: C.heroGrad,
          border: `1px solid ${C.goldBorder}`,
          transition: 'background 0.4s'
        }}>
          <div className="p-2.5 rounded-xl flex-shrink-0" style={{
            background: priorityStyle(selectedRequest.priority).bg,
            color: priorityStyle(selectedRequest.priority).color,
            border: `1px solid ${priorityStyle(selectedRequest.priority).border}`
          }}>{categoryIcon(selectedRequest.category)}</div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold" style={{
              fontFamily: SERIF,
              color: C.espresso,
              transition: 'color 0.4s'
            }}>{selectedRequest.title}</p>
            <p className="text-xs mt-0.5" style={{
              color: C.sienna,
              fontFamily: SANS
            }}><span>{selectedRequest.unit}</span><span> · </span><span>{selectedRequest.property}</span></p>
          </div>
        </div>
        <p className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-3" style={{
          color: C.sienna,
          fontFamily: SANS
        }}>Select New Status</p>
        <div className="space-y-2.5">
          {statusOptions.map(opt => {
            const isCurrent = selectedRequest.status === opt.label;
            const isSelected = newStatus === opt.label;
            return <motion.button key={opt.id} onClick={() => !isCurrent && setNewStatus(isSelected ? '' : opt.label)} whileTap={{
              scale: 0.98
            }} className="w-full flex items-center justify-between px-4 py-3.5 rounded-xl" style={isCurrent ? {
              background: opt.bg,
              border: `1px solid ${opt.border}`,
              opacity: 0.5
            } : isSelected ? {
              background: opt.bg,
              border: `2px solid ${opt.color}`,
              transition: 'background 0.3s'
            } : {
              ...cardStyle,
              border: `1px solid ${C.border}`
            }}>
              <div className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{
                  background: opt.color
                }} />
                <span className="text-sm font-semibold" style={{
                  color: isSelected || isCurrent ? opt.color : C.espresso,
                  fontFamily: SANS,
                  transition: 'color 0.3s'
                }}>{opt.label}</span>
                {isCurrent && <span className="text-[10px] font-semibold" style={{
                  color: opt.color,
                  fontFamily: SANS,
                  opacity: 0.7
                }}>(current)</span>}
              </div>
              {isSelected && <motion.div initial={{
                scale: 0
              }} animate={{
                scale: 1
              }} className="w-5 h-5 rounded-full flex items-center justify-center" style={{
                background: goldGrad
              }}>
                <CheckCircle2 size={12} style={{
                  color: '#FAF7F2'
                }} />
              </motion.div>}
            </motion.button>;
          })}
        </div>
        {statusUpdated ? <motion.div initial={{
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
          }}><span>Status updated to </span><span>{newStatus}</span></p>
        </motion.div> : <GoldBtn onClick={() => {
          if (newStatus) setStatusUpdated(true);
        }} disabled={!newStatus} className="w-full py-4 flex items-center justify-center gap-2" style={{
          opacity: newStatus ? 1 : 0.5
        }}>
          <CheckCircle2 size={15} /><span>Confirm Update</span>
        </GoldBtn>}
      </div>
    </BottomSheet>;
  };

  // ─── MODAL: ADD NOTE ──────────────────────────────────────────────────────
  const renderAddNote = () => {
    if (!selectedRequest) return null;
    const QUICK_NOTES = [{
      id: 'qn-1',
      text: 'Issue inspected, awaiting parts.'
    }, {
      id: 'qn-2',
      text: 'Repair completed, testing in progress.'
    }, {
      id: 'qn-3',
      text: 'Tenant notified of progress.'
    }, {
      id: 'qn-4',
      text: 'Follow-up required in 24 hours.'
    }];
    return <BottomSheet open={activeModal === 'add-note'} onClose={() => {
      setActiveModal('request-detail');
      setNoteSaved(false);
    }} title="Add Field Note">
      <div className="p-5 space-y-4">
        <div className="rounded-2xl p-3 flex items-center gap-3" style={{
          background: C.goldBg,
          border: `1px solid ${C.goldBorder}`
        }}>
          <div className="p-2 rounded-xl flex-shrink-0" style={{
            background: priorityStyle(selectedRequest.priority).bg,
            color: priorityStyle(selectedRequest.priority).color
          }}>{categoryIcon(selectedRequest.category)}</div>
          <p className="text-sm font-semibold" style={{
            color: C.espresso,
            fontFamily: SERIF,
            transition: 'color 0.4s'
          }}>{selectedRequest.title}</p>
        </div>
        <div>
          <p className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-2.5" style={{
            color: C.sienna,
            fontFamily: SANS
          }}>Quick Notes</p>
          <div className="flex flex-col gap-2">
            {QUICK_NOTES.map(qn => <button key={qn.id} onClick={() => setNoteText(qn.text)} className="text-left px-4 py-2.5 rounded-xl text-xs font-medium" style={noteText === qn.text ? {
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
            }}>{qn.text}</button>)}
          </div>
        </div>
        <div>
          <p className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-1.5" style={{
            color: C.sienna,
            fontFamily: SANS
          }}>Compose</p>
          <textarea rows={3} value={noteText} onChange={e => setNoteText(e.target.value)} placeholder="Describe what you found or did…" className="w-full px-4 py-3 rounded-xl text-sm outline-none resize-none" style={{
            background: C.card,
            border: `1px solid ${C.border}`,
            color: C.espresso,
            fontFamily: SANS,
            transition: 'background 0.4s, border-color 0.4s'
          }} />
        </div>
        {noteSaved ? <motion.div initial={{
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
          }}>Note saved successfully</p>
        </motion.div> : <GoldBtn onClick={() => {
          if (noteText.trim()) setNoteSaved(true);
        }} disabled={!noteText.trim()} className="w-full py-4 flex items-center justify-center gap-2" style={{
          opacity: noteText.trim() ? 1 : 0.5
        }}>
          <CheckCircle2 size={15} /><span>Save Note</span>
        </GoldBtn>}
      </div>
    </BottomSheet>;
  };

  // ─── MODAL: CONTACT TENANT ────────────────────────────────────────────────
  const renderContactTenant = () => {
    if (!selectedRequest) return null;
    const QUICK_MSGS = [{
      id: 'qt-1',
      text: 'I\'m on my way to address the issue.'
    }, {
      id: 'qt-2',
      text: 'We\'re waiting on a part, ETA 2 days.'
    }, {
      id: 'qt-3',
      text: 'The issue has been resolved. Please confirm.'
    }, {
      id: 'qt-4',
      text: 'I need access to your unit. When are you available?'
    }];
    return <BottomSheet open={activeModal === 'message-tenant'} onClose={() => {
      setActiveModal('request-detail');
      setMessageSent(false);
    }} title="Contact Tenant">
      <div className="p-5 space-y-4">
        <div className="flex items-center gap-3 px-4 py-3 rounded-2xl" style={{
          background: C.heroGrad,
          border: `1px solid ${C.goldBorder}`,
          transition: 'background 0.4s'
        }}>
          <div className="w-10 h-10 rounded-xl overflow-hidden flex-shrink-0" style={{
            border: '2px solid rgba(212,175,106,0.3)'
          }}>
            <img src={MT_MEMBER.avatar} alt={`${MT_MEMBER.name} avatar`} className="w-full h-full" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold" style={{
              color: C.espresso,
              fontFamily: SERIF,
              transition: 'color 0.4s'
            }}>{selectedRequest.tenant}</p>
            <p className="text-[11px]" style={{
              color: C.sienna,
              fontFamily: SANS
            }}>{selectedRequest.tenantPhone}</p>
          </div>
          <div className="flex gap-2">
            <div className="p-2 rounded-xl" style={{
              background: C.violetBg,
              color: C.violetText,
              border: `1px solid ${C.violetBorder}`
            }}><Phone size={13} /></div>
            <div className="p-2 rounded-xl" style={{
              background: C.skyBg,
              color: C.skyText,
              border: `1px solid ${C.skyBorder}`
            }}><MessageSquare size={13} /></div>
          </div>
        </div>
        <div>
          <p className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-2.5" style={{
            color: C.sienna,
            fontFamily: SANS
          }}>Quick Messages</p>
          <div className="flex flex-col gap-2">
            {QUICK_MSGS.map(qm => <button key={qm.id} onClick={() => setMessageText(qm.text)} className="text-left px-4 py-2.5 rounded-xl text-xs font-medium" style={messageText === qm.text ? {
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
            }}>{qm.text}</button>)}
          </div>
        </div>
        <div>
          <p className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-1.5" style={{
            color: C.sienna,
            fontFamily: SANS
          }}>Compose</p>
          <textarea rows={3} value={messageText} onChange={e => setMessageText(e.target.value)} placeholder="Type your message…" className="w-full px-4 py-3 rounded-xl text-sm outline-none resize-none" style={{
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
          }}><span>Message sent to </span><span>{selectedRequest.tenant}</span></p>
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

  // ─── MODAL: NOTIFICATIONS ─────────────────────────────────────────────────
  const renderNotifications = () => {
    const notifStyles: Record<MTNotification['type'], {
      color: string;
      bg: string;
      icon: React.ReactNode;
    }> = {
      alert: {
        color: C.roseText,
        bg: C.roseBg,
        icon: <AlertCircle size={14} />
      },
      assigned: {
        color: C.amberText,
        bg: C.amberBg,
        icon: <ListChecks size={14} />
      },
      resolved: {
        color: C.emeraldText,
        bg: C.emeraldBg,
        icon: <CheckCircle2 size={14} />
      },
      message: {
        color: C.skyText,
        bg: C.skyBg,
        icon: <MessageSquare size={14} />
      }
    };
    return <BottomSheet open={activeModal === 'notifications'} onClose={closeModal} title="Notifications">
      <div className="p-5 space-y-3">
        {MT_NOTIFICATIONS.map(notif => {
          const ns = notifStyles[notif.type];
          return <div key={notif.id} className="rounded-2xl p-4" style={notif.read ? cardStyle : {
            background: C.goldBg,
            border: `1px solid ${C.goldBorder}`,
            transition: 'background 0.4s'
          }}>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl flex-shrink-0" style={{
                background: ns.bg,
                color: ns.color
              }}>{ns.icon}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-semibold" style={{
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
                }}>{notif.desc}</p>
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
  const renderFilters = () => <BottomSheet open={activeModal === 'filters'} onClose={closeModal} title="Filter Requests">
      <div className="p-5 space-y-5">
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
        <div>
          <p className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-3" style={{
          color: C.sienna,
          fontFamily: SANS
        }}>Status</p>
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
        <GoldBtn onClick={closeModal} className="w-full py-3.5 flex items-center justify-center gap-2"><span>Apply Filters</span></GoldBtn>
        <button onClick={() => {
        setFilterStatus('All');
        setFilterPriority('All');
        closeModal();
      }} className="w-full py-3 rounded-xl text-sm font-medium" style={{
        background: C.elevated,
        color: C.umber,
        border: `1px solid ${C.border}`,
        fontFamily: SANS,
        transition: 'color 0.4s'
      }}>Clear All</button>
      </div>
    </BottomSheet>;

  // ─── MODAL: PERFORMANCE DASHBOARD ────────────────────────────────────────
  const renderPerformance = () => {
    const completionRate = Math.round(resolvedCount / myRequests.length * 100);
    const weeklyData = [{
      id: 'wd-1',
      day: 'Mon',
      resolved: 3,
      target: 4
    }, {
      id: 'wd-2',
      day: 'Tue',
      resolved: 5,
      target: 4
    }, {
      id: 'wd-3',
      day: 'Wed',
      resolved: 2,
      target: 4
    }, {
      id: 'wd-4',
      day: 'Thu',
      resolved: 6,
      target: 4
    }, {
      id: 'wd-5',
      day: 'Fri',
      resolved: 4,
      target: 4
    }, {
      id: 'wd-6',
      day: 'Sat',
      resolved: 5,
      target: 4
    }, {
      id: 'wd-7',
      day: 'Sun',
      resolved: 3,
      target: 4
    }];
    const maxBar = Math.max(...weeklyData.map(d => d.resolved));
    const monthlyBreakdown = [{
      id: 'mb-1',
      label: 'Electrical',
      count: 38,
      color: C.amberText,
      bg: C.amberBg,
      border: C.amberBorder
    }, {
      id: 'mb-2',
      label: 'Plumbing',
      count: 31,
      color: C.skyText,
      bg: C.skyBg,
      border: C.skyBorder
    }, {
      id: 'mb-3',
      label: 'HVAC',
      count: 29,
      color: C.roseText,
      bg: C.roseBg,
      border: C.roseBorder
    }, {
      id: 'mb-4',
      label: 'General',
      count: 27,
      color: C.violetText,
      bg: C.violetBg,
      border: C.violetBorder
    }, {
      id: 'mb-5',
      label: 'Security',
      count: 17,
      color: C.emeraldText,
      bg: C.emeraldBg,
      border: C.emeraldBorder
    }];
    const totalCategoryCount = monthlyBreakdown.reduce((s, m) => s + m.count, 0);
    const kpis = [{
      id: 'kp-1',
      label: 'Avg. Response Time',
      value: '1.4h',
      sub: 'vs 2.1h last month',
      positive: true,
      color: C.emeraldText,
      bg: C.emeraldBg,
      border: C.emeraldBorder
    }, {
      id: 'kp-2',
      label: 'On-Time Rate',
      value: '87%',
      sub: '+5% vs last month',
      positive: true,
      color: C.gold,
      bg: C.goldBg,
      border: C.goldBorder
    }, {
      id: 'kp-3',
      label: 'Escalation Rate',
      value: '4%',
      sub: '-2% vs last month',
      positive: true,
      color: C.skyText,
      bg: C.skyBg,
      border: C.skyBorder
    }, {
      id: 'kp-4',
      label: 'Resident Rating',
      value: `${MT_MEMBER.rating}★`,
      sub: 'Top 5% of team',
      positive: true,
      color: C.roseText,
      bg: C.roseBg,
      border: C.roseBorder
    }];
    const milestones = [{
      id: 'ml-1',
      label: '100 Tasks Completed',
      earned: true
    }, {
      id: 'ml-2',
      label: 'Zero Escalations (Week)',
      earned: true
    }, {
      id: 'ml-3',
      label: 'Top Performer – Sep',
      earned: true
    }, {
      id: 'ml-4',
      label: '200 Tasks Completed',
      earned: false
    }];
    return <BottomSheet open={activeModal === 'performance'} onClose={closeModal} title="My Performance">
      <div className="p-5 space-y-6 pb-8">

        {/* Hero Stats */}
        <motion.div custom={0} variants={fadeUp} initial="hidden" animate="visible" className="rounded-3xl p-5 relative overflow-hidden" style={{
          background: C.heroGrad,
          border: `1px solid ${C.goldBorder}`,
          transition: 'background 0.4s'
        }}>
          <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full" style={{
            background: 'radial-gradient(circle, rgba(212,175,106,0.12) 0%, transparent 70%)'
          }} />
          <div className="absolute top-0 left-8 right-8 h-px" style={{
            background: 'linear-gradient(90deg, transparent, rgba(212,175,106,0.45), transparent)'
          }} />
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.22em] uppercase" style={{
                  color: C.gold,
                  fontFamily: SANS
                }}>Performance</p>
                <p className="text-[10px]" style={{
                  color: C.sienna,
                  fontFamily: SANS
                }}>October 2023</p>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full" style={{
                background: 'rgba(212,146,74,0.12)',
                border: '1px solid rgba(212,146,74,0.2)'
              }}>
                <Star size={11} style={{
                  color: C.gold
                }} />
                <span className="text-xs font-bold" style={{
                  color: C.gold,
                  fontFamily: NUM
                }}>{MT_MEMBER.rating}</span>
              </div>
            </div>
            <div className="flex items-end gap-5 mb-5">
              <div>
                <p className="text-5xl font-bold leading-none" style={{
                  fontFamily: NUM,
                  color: C.espresso,
                  transition: 'color 0.4s'
                }}>{MT_MEMBER.completedTasks}</p>
                <p className="text-xs mt-1.5" style={{
                  color: C.sienna,
                  fontFamily: SANS
                }}>Total Tasks Completed</p>
              </div>
              <div className="flex items-center gap-1 mb-1" style={{
                color: C.emeraldText
              }}>
                <ArrowUpRight size={14} />
                <span className="text-xs font-bold" style={{
                  fontFamily: SANS
                }}>+12 this month</span>
              </div>
            </div>

            {/* Completion + On-time bars */}
            <div className="space-y-2">
              {[{
                label: 'Completion Rate',
                value: completionRate,
                color: C.emeraldText
              }, {
                label: 'On-Time Delivery',
                value: 87,
                color: C.gold
              }, {
                label: 'Resident Satisfaction',
                value: Math.round(MT_MEMBER.rating / 5 * 100),
                color: C.skyText
              }].map((bar, i) => <div key={`pb-${i}`}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-medium" style={{
                    color: C.sienna,
                    fontFamily: SANS
                  }}>{bar.label}</span>
                  <span className="text-[10px] font-bold" style={{
                    color: bar.color,
                    fontFamily: NUM
                  }}>{bar.value}%</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden" style={{
                  background: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.07)'
                }}>
                  <motion.div className="h-full rounded-full" initial={{
                    width: 0
                  }} animate={{
                    width: `${bar.value}%`
                  }} transition={{
                    duration: 1.1,
                    delay: 0.3 + i * 0.15,
                    ease: [0.22, 1, 0.36, 1]
                  }} style={{
                    background: bar.color
                  }} />
                </div>
              </div>)}
            </div>
          </div>
        </motion.div>

        {/* KPI Grid */}
        <div>
          <p className="text-[10px] font-semibold tracking-[0.25em] uppercase mb-3" style={{
            color: C.sienna,
            fontFamily: SANS
          }}>Key Metrics</p>
          <div className="grid grid-cols-2 gap-2.5">
            {kpis.map((kpi, i) => <motion.div key={kpi.id} custom={i} variants={scaleIn} initial="hidden" animate="visible" className="rounded-2xl p-3.5" style={{
              background: kpi.bg,
              border: `1px solid ${kpi.border}`,
              transition: 'background 0.4s'
            }}>
              <p className="text-2xl font-bold leading-none mb-1" style={{
                fontFamily: NUM,
                color: kpi.color
              }}>{kpi.value}</p>
              <p className="text-[10px] font-semibold" style={{
                color: kpi.color,
                fontFamily: SANS,
                opacity: 0.85
              }}>{kpi.label}</p>
              <div className="flex items-center gap-1 mt-1.5">
                <ArrowUpRight size={9} style={{
                  color: C.emeraldText
                }} />
                <p className="text-[9px]" style={{
                  color: C.sienna,
                  fontFamily: SANS
                }}>{kpi.sub}</p>
              </div>
            </motion.div>)}
          </div>
        </div>

        {/* Weekly Bar Chart */}
        <div>
          <p className="text-[10px] font-semibold tracking-[0.25em] uppercase mb-3" style={{
            color: C.sienna,
            fontFamily: SANS
          }}>Tasks Resolved – This Week</p>
          <div className="rounded-2xl p-4" style={{
            ...cardStyle
          }}>
            <div className="flex items-end gap-1.5 h-20 mb-2">
              {weeklyData.map((d, i) => <div key={d.id} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-[9px] font-bold" style={{
                  color: C.gold,
                  fontFamily: NUM
                }}>{d.resolved}</span>
                <div className="w-full rounded-t-md relative" style={{
                  height: `${d.resolved / maxBar * 64}px`,
                  background: i === 6 ? goldGrad : isDark ? 'rgba(212,175,106,0.22)' : 'rgba(184,146,74,0.18)',
                  transition: 'background 0.4s'
                }}>
                  {/* Target line marker */}
                  <div className="absolute w-full h-px" style={{
                    bottom: `${d.target / d.resolved * 100}%`,
                    background: 'rgba(184,146,74,0.5)'
                  }} />
                </div>
              </div>)}
            </div>
            <div className="flex gap-2">
              {weeklyData.map(d => <span key={`dl-${d.id}`} className="flex-1 text-center text-[9px] font-medium" style={{
                color: C.sienna,
                fontFamily: SANS
              }}>{d.day}</span>)}
            </div>
            <div className="flex items-center gap-1 mt-3 pt-3" style={{
              borderTop: `1px solid ${C.borderLight}`
            }}>
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-2 rounded-sm" style={{
                  background: goldGrad
                }} />
                <span className="text-[9px]" style={{
                  color: C.sienna,
                  fontFamily: SANS
                }}>Today</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-2 rounded-sm" style={{
                  background: isDark ? 'rgba(212,175,106,0.22)' : 'rgba(184,146,74,0.18)'
                }} />
                <span className="text-[9px]" style={{
                  color: C.sienna,
                  fontFamily: SANS
                }}>Past days</span>
              </div>
              <div className="flex items-center gap-1.5 ml-auto">
                <span className="text-[9px] font-bold" style={{
                  color: C.gold,
                  fontFamily: NUM
                }}>28</span>
                <span className="text-[9px]" style={{
                  color: C.sienna,
                  fontFamily: SANS
                }}>total this week</span>
              </div>
            </div>
          </div>
        </div>

        {/* Category Breakdown */}
        <div>
          <p className="text-[10px] font-semibold tracking-[0.25em] uppercase mb-3" style={{
            color: C.sienna,
            fontFamily: SANS
          }}>Category Breakdown</p>
          <div className="rounded-2xl overflow-hidden" style={cardStyle}>
            {monthlyBreakdown.map((cat, i) => {
              const pct = Math.round(cat.count / totalCategoryCount * 100);
              return <div key={cat.id} className="px-4 py-3.5" style={{
                borderBottom: i < monthlyBreakdown.length - 1 ? `1px solid ${C.borderLight}` : 'none'
              }}>
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full flex-shrink-0" style={{
                      background: cat.color
                    }} />
                    <span className="text-xs font-semibold" style={{
                      color: C.espresso,
                      fontFamily: SANS,
                      transition: 'color 0.4s'
                    }}>{cat.label}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold" style={{
                      color: cat.color,
                      fontFamily: NUM
                    }}>{cat.count}</span>
                    <span className="text-[10px]" style={{
                      color: C.sienna,
                      fontFamily: NUM,
                      opacity: 0.7
                    }}>{pct}%</span>
                  </div>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden" style={{
                  background: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'
                }}>
                  <motion.div className="h-full rounded-full" initial={{
                    width: 0
                  }} animate={{
                    width: `${pct}%`
                  }} transition={{
                    duration: 0.9,
                    delay: i * 0.1,
                    ease: [0.22, 1, 0.36, 1]
                  }} style={{
                    background: cat.color
                  }} />
                </div>
              </div>;
            })}
          </div>
        </div>

        {/* Streak & Milestones */}
        <div>
          <p className="text-[10px] font-semibold tracking-[0.25em] uppercase mb-3" style={{
            color: C.sienna,
            fontFamily: SANS
          }}>Milestones</p>
          <div className="space-y-2.5">
            {milestones.map((ms, i) => <motion.div key={ms.id} custom={i} variants={fadeUp} initial="hidden" animate="visible" className="flex items-center gap-3 px-4 py-3.5 rounded-2xl" style={ms.earned ? {
              background: C.goldBg,
              border: `1px solid ${C.goldBorder}`,
              transition: 'background 0.4s'
            } : {
              ...cardStyle,
              opacity: 0.5
            }}>
              <div className="p-1.5 rounded-xl flex-shrink-0" style={{
                background: ms.earned ? goldGrad : C.elevated
              }}>
                {ms.earned ? <CheckCircle2 size={14} style={{
                  color: '#FAF7F2'
                }} /> : <Clock size={14} style={{
                  color: C.sienna
                }} />}
              </div>
              <p className="text-sm font-semibold flex-1" style={{
                color: ms.earned ? C.espresso : C.sienna,
                fontFamily: SANS,
                transition: 'color 0.4s'
              }}>{ms.label}</p>
              {ms.earned && <Star size={12} style={{
                color: C.gold,
                flexShrink: 0
              }} />}
            </motion.div>)}
          </div>
        </div>

        {/* Streak Banner */}
        <motion.div custom={0} variants={fadeUp} initial="hidden" animate="visible" className="rounded-2xl p-4 flex items-center gap-4" style={{
          background: C.emeraldBg,
          border: `1px solid ${C.emeraldBorder}`,
          transition: 'background 0.4s'
        }}>
          <div className="p-3 rounded-xl flex-shrink-0" style={{
            background: C.emeraldText
          }}>
            <Activity size={18} style={{
              color: '#FAF7F2'
            }} />
          </div>
          <div className="flex-1">
            <p className="text-sm font-bold" style={{
              color: C.emeraldText,
              fontFamily: SANS
            }}>7-Day Active Streak 🔥</p>
            <p className="text-[10px] mt-0.5" style={{
              color: C.sienna,
              fontFamily: SANS
            }}>You've resolved at least one task every day this week</p>
          </div>
          <p className="text-3xl font-bold flex-shrink-0" style={{
            fontFamily: NUM,
            color: C.emeraldText
          }}>7</p>
        </motion.div>

      </div>
    </BottomSheet>;
  };

  // ─── SIDE MENU ────────────────────────────────────────────────────────────
  const MENU_ITEMS = [{
    id: 'mi-1',
    label: 'Dashboard',
    icon: <Home size={16} />,
    tab: 'dashboard' as MTTab
  }, {
    id: 'mi-2',
    label: 'My Requests',
    icon: <Wrench size={16} />,
    tab: 'requests' as MTTab
  }, {
    id: 'mi-3',
    label: 'Task Board',
    icon: <ListChecks size={16} />,
    tab: 'my-tasks' as MTTab
  }, {
    id: 'mi-4',
    label: 'Profile',
    icon: <User size={16} />,
    tab: 'profile' as MTTab
  }];

  // ─── MAIN RENDER ──────────────────────────────────────────────────────────
  return <motion.div className="flex flex-col min-h-screen max-w-md mx-auto relative overflow-hidden" animate={{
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
              }}><Wrench size={14} style={{
                  color: '#FAF7F2'
                }} /></div>
              <div>
                <h2 className="text-sm font-bold tracking-wider uppercase" style={{
                  fontFamily: SERIF,
                  color: C.espresso,
                  transition: 'color 0.4s'
                }}>Maintenance</h2>
                <p className="text-[9px] tracking-[0.2em] uppercase" style={{
                  color: C.gold,
                  fontFamily: SANS
                }}>Team Portal</p>
              </div>
            </div>
          </div>
          <div className="h-px mb-5" style={{
            background: `linear-gradient(90deg, ${C.goldBorder}, transparent)`
          }} />
          <div className="flex-1 space-y-1">
            {MENU_ITEMS.map(item => <button key={item.id} onClick={() => {
              setActiveTab(item.tab);
              setIsMenuOpen(false);
            }} className="w-full text-left p-3.5 rounded-xl flex items-center gap-3" style={activeTab === item.tab ? {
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
              }}>{item.icon}</div>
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
                border: '2px solid rgba(212,175,106,0.3)'
              }}>
                <img src={MT_MEMBER.avatar} alt={`${MT_MEMBER.name} avatar`} className="w-full h-full" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold" style={{
                  color: C.espresso,
                  fontFamily: SANS,
                  transition: 'color 0.4s'
                }}>{MT_MEMBER.name}</p>
                <p className="text-xs" style={{
                  color: C.umber,
                  fontFamily: SANS
                }}>{MT_MEMBER.role}</p>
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
    {renderRequestDetail()}
    {renderUpdateStatus()}
    {renderAddNote()}
    {renderContactTenant()}
    {renderNotifications()}
    {renderFilters()}
    {renderPerformance()}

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
      <motion.button onClick={() => setIsMenuOpen(true)} className="p-2 -ml-1" style={{
        color: C.umber,
        transition: 'color 0.4s'
      }} whileTap={{
        scale: 0.88,
        rotate: -10
      }}>
        <Menu size={22} />
      </motion.button>
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 rounded flex items-center justify-center" style={{
          background: goldGrad
        }}>
          <Wrench size={11} style={{
            color: '#FAF7F2'
          }} />
        </div>
        <span className="font-semibold text-sm tracking-[0.1em] uppercase" style={{
          fontFamily: SERIF,
          color: C.espresso,
          transition: 'color 0.4s'
        }}>Maintenance</span>
      </div>
      <div className="flex items-center gap-2">
        <motion.button onClick={() => setIsDark(!isDark)} className="p-2 rounded-xl" style={{
          background: C.elevated,
          color: C.gold,
          border: `1px solid ${C.goldBorder}`
        }} whileTap={{
          scale: 0.9
        }}>
          {isDark ? <Sun size={14} /> : <Moon size={14} />}
        </motion.button>
        <motion.button onClick={() => openModal('notifications')} className="relative p-2 rounded-xl" style={{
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
          }}>{unreadCount}</motion.span>}
        </motion.button>
      </div>
    </motion.header>

    {/* Gold line */}
    <div className="h-px w-full" style={{
      background: `linear-gradient(90deg, transparent 5%, ${isDark ? 'rgba(212,175,106,0.25)' : 'rgba(184,146,74,0.3)'} 50%, transparent 95%)`,
      transition: 'background 0.4s'
    }} />

    {/* Main Content */}
    <main className="flex-1 overflow-y-auto">
      <AnimatePresence mode="wait">
        {activeTab === 'dashboard' && renderDashboard()}
        {activeTab === 'requests' && renderRequests()}
        {activeTab === 'my-tasks' && renderMyTasks()}
        {activeTab === 'profile' && renderProfile()}
      </AnimatePresence>
    </main>

    {/* Bottom Nav */}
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
        tab: 'dashboard' as MTTab,
        icon: Home,
        label: 'Dashboard'
      }, {
        tab: 'requests' as MTTab,
        icon: Wrench,
        label: 'Requests',
        badge: openCount + inProgressCount + escalatedCount
      }, {
        tab: 'my-tasks' as MTTab,
        icon: ListChecks,
        label: 'Tasks'
      }, {
        tab: 'profile' as MTTab,
        icon: User,
        label: 'Profile'
      }].map(item => <motion.button key={item.tab} onClick={() => setActiveTab(item.tab)} className="flex flex-col items-center gap-1 relative" style={{
        color: activeTab === item.tab ? C.gold : C.sienna
      }} animate={{
        color: activeTab === item.tab ? C.gold : C.sienna
      }} transition={{
        duration: 0.25
      }} whileTap={{
        scale: 0.85
      }}>
        <motion.div className="relative" animate={{
          scale: activeTab === item.tab ? 1.15 : 1,
          y: activeTab === item.tab ? -2 : 0
        }} transition={{
          type: 'spring',
          stiffness: 340,
          damping: 22
        }}>
          <item.icon size={21} fill={activeTab === item.tab ? 'currentColor' : 'none'} strokeWidth={activeTab === item.tab ? 1.5 : 1.8} />
          {'badge' in item && item.badge as number > 0 && <span className="absolute -top-1.5 -right-2 w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-bold" style={{
            background: goldGrad,
            color: '#FAF7F2',
            fontFamily: NUM
          }}>{item.badge}</span>}
        </motion.div>
        <span className="text-[9px] font-semibold tracking-wide" style={{
          fontFamily: SANS
        }}>{item.label}</span>
        {activeTab === item.tab && <motion.div className="absolute -top-3 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full" layoutId="mtNavDot" style={{
          background: C.gold
        }} transition={{
          type: 'spring',
          stiffness: 380,
          damping: 28
        }} />}
      </motion.button>)}
    </motion.nav>
  </motion.div>;
};