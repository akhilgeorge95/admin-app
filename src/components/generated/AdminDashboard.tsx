import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { AppContext, type AppContextValue } from '../../contexts/AppContext';
import { useAuth } from '../../contexts/AuthContext';
import { Building2, Users, Wrench, ChevronRight, Bell, Search, TrendingUp, AlertCircle, CheckCircle2, Clock, User, Phone, Mail, MapPin, Star, Shield, Filter, Plus, X, Home, BarChart3, Settings, LogOut, Activity, Calendar, CreditCard, Menu, Eye, MessageSquare, FileText, Moon, Sun, Zap, Droplets, Camera, Edit2, Ban, RefreshCw, ArrowUpRight, ArrowDownRight, Hash, UserCheck, FileSignature, Info, Send, ChevronDown, BookOpen, AlertTriangle, ReceiptText, Handshake, PhoneCall } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../lib/utils';
import { goldGrad, SERIF, SANS, NUM } from '../../lib/tokens';
import { Badge, BottomSheet, Divider, GoldBtn } from '../ui/SharedPrimitives';
// useStyleHelpers no longer imported here — see comment near old destructure.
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
  TeamMember,
  MaintenanceRequest,
} from '../../types/admin';
import { useNotifications } from '../../api/notifications';
import { DEFAULT_ADMIN } from '../../data/user';

// Domain types live in src/types/admin.ts. Mock data + animation variants
// moved to src/data/ + src/lib/animations.ts (action 08). All domain data
// now flows through src/api/<resource>.ts hooks (action 11 sub-2).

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
  const { data: notifications = [] } = useNotifications();
  const unreadCount = notifications.filter(n => !n.read).length;
  // Form state for message-team / assign-task / assign-request / tenant-comm /
  // tenant-guidelines moved into the respective modal components in action 06
  // sub-3 / sub-5; this layout no longer owns it.
  // useStyleHelpers() previously destructured here, but the layout now
  // consumes none of its outputs (every helper consumer lives in an
  // extracted modal/screen that calls useStyleHelpers itself, inside the
  // AppContext.Provider tree). The dead destructure also triggered the
  // provider-not-found throw in tests because useStyleHelpers calls
  // useAppContext, and the layout's own provider only wraps its return —
  // not its body. Removed in action 10.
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
  const { logout } = useAuth();
  const handleSignOut = useCallback(() => {
    setIsMenuOpen(false);
    logout();
    navigate('/login', { replace: true });
  }, [logout, navigate]);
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
      displayName: DEFAULT_ADMIN.name,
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
                <button onClick={handleSignOut} className="w-full flex items-center gap-3 p-3.5 rounded-xl" style={{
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