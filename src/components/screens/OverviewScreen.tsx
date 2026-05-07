import { motion } from 'framer-motion';
import {
  Activity,
  AlertCircle,
  ArrowDownRight,
  ArrowUpRight,
  BookOpen,
  Building2,
  ChevronRight,
  Clock,
  CreditCard,
  FileSignature,
  FileText,
  Plus,
  TrendingUp,
  User,
  Users,
  Wrench,
} from 'lucide-react';
import { useAppContext } from '../../contexts/AppContext';
import { useStyleHelpers } from '../../lib/styleHelpers';
import { categoryIcon } from '../../lib/categoryIcon';
import { goldGrad, SERIF, SANS, NUM } from '../../lib/tokens';
import { Badge } from '../ui/SharedPrimitives';
import { cn } from '../../lib/utils';
import { useMaintenance, type MaintenanceRequest } from '../../api/maintenance';
import { useTenants } from '../../api/tenants';
import { fadeIn, fadeUp, scaleIn } from '../../lib/animations';
import type { AdminTab, KpiCard } from '../../types/admin';

interface OverviewScreenProps {
  setActiveTab: (tab: AdminTab) => void;
  setFilterStatus: (s: string) => void;
  setSelectedRequest: (r: MaintenanceRequest | null) => void;
}

export const OverviewScreen = ({
  setActiveTab,
  setFilterStatus,
  setSelectedRequest,
}: OverviewScreenProps) => {
  const { C, isDark, openModal } = useAppContext();
  const { cardStyle, priorityStyle, requestStatusStyle } = useStyleHelpers();
  const { data: TENANTS = [], isLoading: tenantsLoading } = useTenants();
  const { data: MAINTENANCE_REQUESTS = [], isLoading: maintLoading } = useMaintenance();
  const isLoading = tenantsLoading || maintLoading;
  const KPI_CARDS: KpiCard[] = [
    {
      id: 'kpi-1',
      label: 'Total Tenants',
      value: `${TENANTS.length}`,
      sub: '5 properties',
      trend: 3.4,
      trendUp: true,
      icon: <Users size={16} />,
      bg: C.goldBg,
      color: C.gold,
      border: C.goldBorder,
    },
    {
      id: 'kpi-2',
      label: 'Occupancy Rate',
      value: '94.8%',
      sub: '145 of 153 units',
      trend: 1.2,
      trendUp: true,
      icon: <Building2 size={16} />,
      bg: C.emeraldBg,
      color: C.emeraldText,
      border: C.emeraldBorder,
    },
    {
      id: 'kpi-3',
      label: 'Overdue Rent',
      value: 'AED 17.5k',
      sub: '2 tenants',
      trend: 18.4,
      trendUp: false,
      icon: <AlertCircle size={16} />,
      bg: C.roseBg,
      color: C.roseText,
      border: C.roseBorder,
    },
    {
      id: 'kpi-4',
      label: 'Leases Expiring',
      value: '3',
      sub: 'Within 90 days',
      trend: 0,
      trendUp: false,
      icon: <FileSignature size={16} />,
      bg: C.amberBg,
      color: C.amberText,
      border: C.amberBorder,
    },
  ];
  const activityFeed = [
    {
      id: 'af-1',
      text: 'Rent received from Ana Reyes — Villa 3',
      time: '10 min ago',
      icon: <CreditCard size={13} />,
      color: C.emeraldText,
      bg: C.emeraldBg,
    },
    {
      id: 'af-2',
      text: 'HVAC request escalated – Unit 402 (Sarah Jenkins)',
      time: '25 min ago',
      icon: <AlertCircle size={13} />,
      color: C.roseText,
      bg: C.roseBg,
    },
    {
      id: 'af-3',
      text: 'New maintenance ticket from Tom Bradley',
      time: '1h ago',
      icon: <Wrench size={13} />,
      color: C.skyText,
      bg: C.skyBg,
    },
    {
      id: 'af-4',
      text: 'Lease renewal offered to Sarah Jenkins',
      time: '2h ago',
      icon: <FileText size={13} />,
      color: C.amberText,
      bg: C.amberBg,
    },
    {
      id: 'af-5',
      text: 'Move-out notice received from Elena Vasquez',
      time: '4h ago',
      icon: <User size={13} />,
      color: C.violetText,
      bg: C.violetBg,
    },
  ];
  if (isLoading)
    return (
      <div className="px-5 pt-10 text-sm" style={{ color: C.sienna, fontFamily: SANS }}>
        Loading overview…
      </div>
    );
  return (
    <motion.div
      key="overview"
      variants={fadeIn}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="space-y-5 pb-28"
    >
      {/* Welcome */}
      <section className="px-5 pt-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <p
            className="text-[10px] font-semibold tracking-[0.22em] uppercase mb-0.5"
            style={{ color: C.gold, fontFamily: SANS }}
          >
            Admin Dashboard
          </p>
          <h1
            className="text-[26px] font-bold leading-tight"
            style={{
              fontFamily: SERIF,
              color: C.espresso,
              letterSpacing: '-0.01em',
              transition: 'color 0.4s',
            }}
          >
            Good Morning, Admin
          </h1>
          <p className="text-xs mt-0.5" style={{ color: C.sienna, fontFamily: SANS }}>
            <span>Monday, Oct 27, 2023</span>
            <span> · </span>
            <span>Skyline Heights Group</span>
          </p>
        </motion.div>
      </section>

      {/* KPI Cards */}
      <section className="px-5">
        <div className="grid grid-cols-2 gap-3">
          {KPI_CARDS.map((kpi, i) => (
            <motion.button
              key={kpi.id}
              custom={i}
              variants={scaleIn}
              initial="hidden"
              animate="visible"
              className="rounded-2xl p-4 border text-left w-full"
              style={{ background: kpi.bg, borderColor: kpi.border, transition: 'background 0.4s' }}
              whileTap={{ scale: 0.96 }}
              onClick={() => {
                if (kpi.id === 'kpi-1') setActiveTab('tenants');
                else if (kpi.id === 'kpi-2') openModal('property-breakdown');
                else if (kpi.id === 'kpi-3') {
                  setFilterStatus('Delinquent');
                  setActiveTab('tenants');
                } else if (kpi.id === 'kpi-4') openModal('tenant-lease');
              }}
            >
              <div className="flex items-center justify-between mb-3">
                <div
                  className="p-2 rounded-xl"
                  style={{
                    background: isDark ? `${kpi.color}15` : C.card,
                    color: kpi.color,
                  }}
                >
                  {kpi.icon}
                </div>
                <div
                  className={cn('flex items-center gap-1 text-[10px] font-semibold')}
                  style={{ color: kpi.trendUp ? C.emeraldText : C.roseText }}
                >
                  {kpi.trendUp ? <ArrowUpRight size={11} /> : <ArrowDownRight size={11} />}
                  <span style={{ fontFamily: NUM }}>{kpi.trend}%</span>
                </div>
              </div>
              <p
                className="text-xl font-bold leading-none mb-0.5"
                style={{ fontFamily: NUM, color: kpi.color }}
              >
                {kpi.value}
              </p>
              <p
                className="text-[10px] font-semibold mt-1"
                style={{ color: kpi.color, fontFamily: SANS, opacity: 0.85 }}
              >
                {kpi.label}
              </p>
              <p
                className="text-[9px] mt-0.5"
                style={{ color: kpi.color, fontFamily: SANS, opacity: 0.6 }}
              >
                {kpi.sub}
              </p>
              <div
                className="flex items-center gap-1 mt-2 pt-2"
                style={{ borderTop: `1px solid ${kpi.border}` }}
              >
                <span
                  className="text-[9px] font-semibold"
                  style={{ color: kpi.color, fontFamily: SANS, opacity: 0.7 }}
                >
                  Tap to view
                </span>
                <ChevronRight size={9} style={{ color: kpi.color, opacity: 0.7 }} />
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Payment Overview */}
      <section className="px-5">
        <motion.button
          onClick={() => openModal('tenant-payments')}
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="w-full rounded-3xl p-5 relative overflow-hidden text-left"
          style={{
            background: C.heroGrad,
            border: `1px solid ${C.goldBorder}`,
            boxShadow: isDark ? '0 -8px 40px rgba(0,0,0,0.5)' : '0 -8px 40px rgba(184,146,74,0.12)',
            transition: 'background 0.4s',
          }}
        >
          <div
            className="absolute top-0 left-8 right-8 h-px"
            style={{
              background: 'linear-gradient(90deg, transparent, rgba(212,175,106,0.4), transparent)',
            }}
          />
          <div
            className="absolute -top-10 -right-10 w-36 h-36 rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(212,175,106,0.10) 0%, transparent 70%)',
            }}
          />
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p
                  className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-0.5"
                  style={{ color: C.umber, fontFamily: SANS }}
                >
                  Monthly Rent Collections
                </p>
                <p className="text-[10px] font-medium" style={{ color: C.gold, fontFamily: SANS }}>
                  November 2023
                </p>
              </div>
              <div
                className="p-2.5 rounded-xl"
                style={{
                  background: 'rgba(212,175,106,0.1)',
                  border: '1px solid rgba(212,175,106,0.2)',
                }}
              >
                <TrendingUp size={17} style={{ color: C.gold }} />
              </div>
            </div>
            <p
              className="text-4xl font-bold mb-1"
              style={{ fontFamily: NUM, color: C.espresso, transition: 'color 0.4s' }}
            >
              AED 17,300
              <span className="text-xl font-medium" style={{ color: C.umber }}>
                .00
              </span>
            </p>
            <div className="flex items-center gap-2 mb-4">
              <span
                className="flex items-center gap-1 text-xs font-semibold"
                style={{ color: C.emeraldText, fontFamily: NUM }}
              >
                <ArrowUpRight size={12} />
                <span>4 of 6 collected</span>
              </span>
              <span style={{ color: C.sienna }}>·</span>
              <span className="text-xs" style={{ color: C.roseText, fontFamily: SANS }}>
                AED 17.5k overdue
              </span>
            </div>
            <div className="flex items-end gap-1.5 h-8">
              {[72, 80, 68, 88, 76, 94, 82].map((h, i) => (
                <div
                  key={`bar-${i}`}
                  className="flex-1 rounded-sm"
                  style={{
                    height: `${h}%`,
                    background: i === 6 ? goldGrad : `rgba(184,146,74,${isDark ? 0.25 : 0.2})`,
                    transition: 'background 0.4s',
                  }}
                />
              ))}
            </div>
            <div className="flex justify-between mt-2">
              {['May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'].map(m => (
                <span
                  key={m}
                  className="text-[8px] font-medium"
                  style={{ color: C.sienna, fontFamily: SANS }}
                >
                  {m}
                </span>
              ))}
            </div>
            <div className="flex items-center justify-end mt-3 gap-1.5" style={{ color: C.gold }}>
              <span className="text-[11px] font-semibold" style={{ fontFamily: SANS }}>
                View All Payments
              </span>
              <ChevronRight size={12} />
            </div>
          </div>
        </motion.button>
      </section>

      {/* Quick Actions */}
      <section className="px-5">
        <p
          className="text-[10px] font-semibold tracking-[0.25em] uppercase mb-3"
          style={{ color: C.sienna, fontFamily: SANS }}
        >
          Quick Actions
        </p>
        <div className="grid grid-cols-4 gap-2">
          {[
            {
              id: 'qa-1',
              icon: <Plus size={18} />,
              label: 'Add Tenant',
              bg: C.goldBg,
              color: C.gold,
              border: C.goldBorder,
              action: () => openModal('add-tenant'),
            },
            {
              id: 'qa-2',
              icon: <FileSignature size={18} />,
              label: 'Leases',
              bg: C.skyBg,
              color: C.skyText,
              border: C.skyBorder,
              action: () => openModal('tenant-lease'),
            },
            {
              id: 'qa-3',
              icon: <Activity size={18} />,
              label: 'Requests',
              bg: C.roseBg,
              color: C.roseText,
              border: C.roseBorder,
              action: () => setActiveTab('maintenance'),
            },
            {
              id: 'qa-4',
              icon: <BookOpen size={18} />,
              label: 'Guidelines',
              bg: C.violetBg,
              color: C.violetText,
              border: C.violetBorder,
              action: () => openModal('tenant-guidelines'),
            },
          ].map((a, i) => (
            <motion.button
              key={a.id}
              custom={i}
              variants={scaleIn}
              initial="hidden"
              animate="visible"
              onClick={a.action}
              className="flex flex-col items-center gap-2"
              whileTap={{ scale: 0.88 }}
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center"
                style={{
                  background: a.bg,
                  border: `1px solid ${a.border}`,
                  color: a.color,
                  transition: 'background 0.4s',
                }}
              >
                {a.icon}
              </div>
              <span
                className="text-[10px] font-medium"
                style={{ color: C.umber, fontFamily: SANS }}
              >
                {a.label}
              </span>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Escalated Requests */}
      <section className="px-5">
        <div className="flex items-center justify-between mb-3">
          <p
            className="text-[10px] font-semibold tracking-[0.25em] uppercase"
            style={{ color: C.sienna, fontFamily: SANS }}
          >
            Needs Attention
          </p>
          <motion.button
            onClick={() => setActiveTab('maintenance')}
            className="text-[11px] font-semibold flex items-center gap-1"
            style={{ color: C.gold, fontFamily: SANS }}
            whileTap={{ scale: 0.93 }}
          >
            <span>View All</span>
            <ChevronRight size={11} />
          </motion.button>
        </div>
        <div className="space-y-2.5">
          {MAINTENANCE_REQUESTS.filter(
            r => r.status === 'Escalated' || r.status === 'In Progress'
          ).map((req, i) => {
            const ps = priorityStyle(req.priority);
            const rs = requestStatusStyle(req.status);
            return (
              <motion.button
                key={req.id}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                onClick={() => {
                  setSelectedRequest(req);
                  openModal('maintenance-detail');
                }}
                className="w-full text-left rounded-2xl p-4"
                style={cardStyle}
                whileTap={{ scale: 0.99 }}
              >
                <div className="flex items-start gap-3">
                  <div
                    className="p-2.5 rounded-xl flex-shrink-0"
                    style={{
                      background: ps.bg,
                      color: ps.color,
                      border: `1px solid ${ps.border}`,
                    }}
                  >
                    {categoryIcon(req.category)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <p
                        className="text-sm font-semibold leading-snug"
                        style={{
                          color: C.espresso,
                          fontFamily: SERIF,
                          transition: 'color 0.4s',
                        }}
                      >
                        {req.title}
                      </p>
                      <Badge bg={rs.bg} color={rs.color} border={rs.border}>
                        {req.status}
                      </Badge>
                    </div>
                    <p className="text-xs" style={{ color: C.sienna, fontFamily: SANS }}>
                      <span>{req.unit}</span>
                      <span> · </span>
                      <span>{req.property}</span>
                    </p>
                    <div
                      className="flex items-center justify-between mt-2.5 pt-2"
                      style={{ borderTop: `1px solid ${C.borderLight}` }}
                    >
                      <div className="flex items-center gap-1.5" style={{ color: C.sienna }}>
                        <User size={10} />
                        <span className="text-[10px]" style={{ fontFamily: SANS }}>
                          {req.tenant}
                        </span>
                      </div>
                      <div className="flex items-center gap-1" style={{ color: C.roseText }}>
                        <Clock size={10} />
                        <span className="text-[10px] font-semibold" style={{ fontFamily: SANS }}>
                          Due {req.dueDate}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* Activity Feed */}
      <section className="px-5">
        <p
          className="text-[10px] font-semibold tracking-[0.25em] uppercase mb-3"
          style={{ color: C.sienna, fontFamily: SANS }}
        >
          Recent Activity
        </p>
        <div className="rounded-2xl overflow-hidden" style={cardStyle}>
          {activityFeed.map((item, i) => (
            <div
              key={item.id}
              className="flex items-center gap-3 px-4 py-3.5"
              style={{
                borderBottom: i < activityFeed.length - 1 ? `1px solid ${C.borderLight}` : 'none',
              }}
            >
              <div
                className="p-2 rounded-xl flex-shrink-0"
                style={{ background: item.bg, color: item.color }}
              >
                {item.icon}
              </div>
              <div className="flex-1 min-w-0">
                <p
                  className="text-xs font-medium leading-snug"
                  style={{ color: C.umber, fontFamily: SANS }}
                >
                  {item.text}
                </p>
              </div>
              <span
                className="text-[9px] font-medium flex-shrink-0"
                style={{ color: C.sienna, fontFamily: SANS }}
              >
                {item.time}
              </span>
            </div>
          ))}
        </div>
      </section>
    </motion.div>
  );
};
OverviewScreen.displayName = 'OverviewScreen';
