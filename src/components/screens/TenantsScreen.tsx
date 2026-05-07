import { motion } from 'framer-motion';
import { AlertCircle, Building2, Clock, DollarSign, Filter, Plus, Search, X } from 'lucide-react';
import { useAppContext } from '../../contexts/AppContext';
import { useStyleHelpers } from '../../lib/styleHelpers';
import { goldGrad, SERIF, SANS, NUM } from '../../lib/tokens';
import { Badge } from '../ui/SharedPrimitives';
import { useTenants, type Tenant } from '../../api/tenants';
import { fadeIn, fadeUp, scaleIn } from '../../lib/animations';

interface TenantsScreenProps {
  searchQuery: string;
  setSearchQuery: (s: string) => void;
  filterStatus: string;
  filterProperty: string;
  setFilterProperty: (s: string) => void;
  setSelectedTenant: (t: Tenant | null) => void;
}

export const TenantsScreen = ({
  searchQuery,
  setSearchQuery,
  filterStatus,
  filterProperty,
  setFilterProperty,
  setSelectedTenant,
}: TenantsScreenProps) => {
  const { C, openModal } = useAppContext();
  const { cardStyle, tenantStatusStyle } = useStyleHelpers();
  const { data: TENANTS = [], isLoading, error } = useTenants();
  const filtered = TENANTS.filter(
    t =>
      (filterStatus === 'All' || t.status === filterStatus) &&
      (filterProperty === 'All' || t.property === filterProperty) &&
      (t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.unit.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.property.toLowerCase().includes(searchQuery.toLowerCase()))
  );
  const PROPERTY_NAMES = ['All', ...Array.from(new Set(TENANTS.map(t => t.property)))];
  const tenantStats = [
    {
      id: 'ts-1',
      label: 'Total',
      value: `${TENANTS.length}`,
      color: C.gold,
      bg: C.goldBg,
      border: C.goldBorder,
    },
    {
      id: 'ts-2',
      label: 'Current',
      value: `${TENANTS.filter(t => t.status === 'Current').length}`,
      color: C.emeraldText,
      bg: C.emeraldBg,
      border: C.emeraldBorder,
    },
    {
      id: 'ts-3',
      label: 'Issues',
      value: `${TENANTS.filter(t => t.status === 'Late' || t.status === 'Delinquent').length}`,
      color: C.roseText,
      bg: C.roseBg,
      border: C.roseBorder,
    },
  ];
  if (isLoading)
    return (
      <div className="px-5 pt-10 text-sm" style={{ color: C.sienna, fontFamily: SANS }}>
        Loading tenants…
      </div>
    );
  if (error)
    return (
      <div className="px-5 pt-10 text-sm" style={{ color: C.roseText, fontFamily: SANS }}>
        Could not load tenants.
      </div>
    );
  return (
    <motion.div
      key="tenants"
      variants={fadeIn}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="pb-28"
    >
      <div className="px-5 pt-6 pb-4">
        <h2
          className="text-[26px] font-bold mb-1"
          style={{
            fontFamily: SERIF,
            color: C.espresso,
            letterSpacing: '-0.01em',
            transition: 'color 0.4s',
          }}
        >
          Tenants
        </h2>
        <p className="text-xs" style={{ color: C.sienna, fontFamily: SANS }}>
          Manage all residents and lease holders
        </p>
        <div className="grid grid-cols-3 gap-2.5 mt-4">
          {tenantStats.map((s, i) => (
            <motion.div
              key={s.id}
              custom={i}
              variants={scaleIn}
              initial="hidden"
              animate="visible"
              className="rounded-2xl p-3 text-center border"
              style={{ background: s.bg, borderColor: s.border, transition: 'background 0.4s' }}
            >
              <p className="text-2xl font-bold" style={{ fontFamily: NUM, color: s.color }}>
                {s.value}
              </p>
              <p
                className="text-[10px] font-semibold mt-0.5"
                style={{ color: s.color, fontFamily: SANS, opacity: 0.8 }}
              >
                {s.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Tenant section sub-tabs */}
        <div className="flex gap-2 mt-4 overflow-x-auto pb-1">
          {[
            { id: 'stab-1', label: 'Directory', action: () => {} },
            { id: 'stab-2', label: 'Leases', action: () => openModal('tenant-lease') },
            { id: 'stab-3', label: 'Payments', action: () => openModal('tenant-payments') },
            { id: 'stab-4', label: 'Guidelines', action: () => openModal('tenant-guidelines') },
          ].map((tab, i) => (
            <button
              key={tab.id}
              onClick={tab.action}
              className="flex-shrink-0 px-3.5 py-1.5 rounded-full text-[11px] font-semibold"
              style={
                i === 0
                  ? { background: goldGrad, color: '#FAF7F2', fontFamily: SANS }
                  : {
                      background: C.card,
                      color: C.umber,
                      border: `1px solid ${C.border}`,
                      fontFamily: SANS,
                      transition: 'background 0.4s',
                    }
              }
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Property filter pills */}
        <div className="mt-3">
          <div className="flex items-center gap-2 mb-2">
            <Building2 size={10} style={{ color: C.sienna }} />
            <p
              className="text-[9px] font-semibold tracking-[0.22em] uppercase"
              style={{ color: C.sienna, fontFamily: SANS }}
            >
              Filter by Property
            </p>
            {filterProperty !== 'All' && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                onClick={() => setFilterProperty('All')}
                className="ml-auto flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-semibold"
                style={{
                  background: C.goldBg,
                  color: C.gold,
                  border: `1px solid ${C.goldBorder}`,
                  fontFamily: SANS,
                }}
              >
                <X size={8} />
                <span>Clear</span>
              </motion.button>
            )}
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
            {PROPERTY_NAMES.map(prop => {
              const isActive = filterProperty === prop;
              const count =
                prop === 'All' ? TENANTS.length : TENANTS.filter(t => t.property === prop).length;
              return (
                <motion.button
                  key={prop}
                  onClick={() => setFilterProperty(prop)}
                  whileTap={{ scale: 0.93 }}
                  className="flex-shrink-0 flex items-center gap-1.5 pl-3 pr-2.5 py-2 rounded-xl text-[11px] font-semibold"
                  style={
                    isActive
                      ? {
                          background: goldGrad,
                          color: '#FAF7F2',
                          fontFamily: SANS,
                          boxShadow: '0 2px 8px rgba(180,100,40,0.25)',
                        }
                      : {
                          background: C.card,
                          color: C.umber,
                          border: `1px solid ${C.border}`,
                          fontFamily: SANS,
                          transition: 'background 0.3s',
                        }
                  }
                >
                  <span>{prop === 'All' ? 'All Properties' : prop}</span>
                  <span
                    className="text-[9px] font-bold px-1.5 py-0.5 rounded-full"
                    style={{
                      background: isActive ? 'rgba(255,255,255,0.2)' : C.goldBg,
                      color: isActive ? '#FAF7F2' : C.gold,
                      fontFamily: SANS,
                    }}
                  >
                    {count}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>

        <div className="flex gap-2 mt-3">
          <div
            className="flex-1 flex items-center gap-2 px-3.5 py-3 rounded-xl"
            style={{
              background: C.card,
              border: `1px solid ${C.border}`,
              transition: 'background 0.4s',
            }}
          >
            <Search size={14} style={{ color: C.sienna }} />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search tenants, units…"
              className="flex-1 text-sm bg-transparent outline-none"
              style={{ color: C.espresso, fontFamily: SANS }}
            />
          </div>
          <motion.button
            aria-label="Filter"
            onClick={() => openModal('filters')}
            whileTap={{ scale: 0.9 }}
            className="p-3 rounded-xl flex items-center justify-center"
            style={{
              background: filterStatus !== 'All' || filterProperty !== 'All' ? C.goldBg : C.card,
              border: `1px solid ${
                filterStatus !== 'All' || filterProperty !== 'All' ? C.goldBorder : C.border
              }`,
              color: filterStatus !== 'All' || filterProperty !== 'All' ? C.gold : C.sienna,
              transition: 'background 0.4s',
            }}
          >
            <Filter size={16} />
          </motion.button>
          <motion.button
            aria-label="Add tenant"
            onClick={() => openModal('add-tenant')}
            whileTap={{ scale: 0.9 }}
            className="p-3 rounded-xl"
            style={{ background: goldGrad, color: '#FAF7F2' }}
          >
            <Plus size={16} />
          </motion.button>
        </div>
      </div>

      <div className="px-5 space-y-3">
        {filtered.map((tenant, i) => {
          const ss = tenantStatusStyle(tenant.status);
          return (
            <motion.button
              key={tenant.id}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              onClick={() => {
                setSelectedTenant(tenant);
                openModal('tenant-detail');
              }}
              className="w-full text-left rounded-2xl p-4"
              style={cardStyle}
              whileTap={{ scale: 0.99 }}
            >
              <div className="flex items-start gap-3.5">
                <div className="relative flex-shrink-0">
                  <div
                    className="w-11 h-11 rounded-2xl overflow-hidden"
                    style={{ border: `1.5px solid ${C.border}` }}
                  >
                    <img
                      src={tenant.avatar}
                      alt={`${tenant.name} avatar`}
                      className="w-full h-full"
                    />
                  </div>
                  <div
                    className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2"
                    style={{
                      background:
                        tenant.status === 'Current'
                          ? C.emeraldText
                          : tenant.status === 'Late'
                            ? C.amberText
                            : tenant.status === 'Vacating'
                              ? C.skyText
                              : C.roseText,
                      borderColor: C.card,
                    }}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p
                        className="font-semibold text-sm leading-snug"
                        style={{
                          color: C.espresso,
                          fontFamily: SERIF,
                          transition: 'color 0.4s',
                        }}
                      >
                        {tenant.name}
                      </p>
                      <p
                        className="text-[11px] truncate"
                        style={{ color: C.sienna, fontFamily: SANS }}
                      >
                        <span>{tenant.unit}</span>
                        <span> · </span>
                        <span>{tenant.property}</span>
                      </p>
                    </div>
                    <Badge bg={ss.bg} color={ss.color} border={ss.border}>
                      {tenant.status}
                    </Badge>
                  </div>
                  <div
                    className="flex items-center gap-3 mt-2.5 pt-2.5"
                    style={{ borderTop: `1px solid ${C.borderLight}` }}
                  >
                    <div className="flex items-center gap-1.5">
                      <div className="p-1 rounded-lg" style={{ background: C.goldBg }}>
                        <DollarSign size={10} style={{ color: C.gold }} />
                      </div>
                      <span
                        className="text-xs font-bold"
                        style={{ color: C.gold, fontFamily: NUM, transition: 'color 0.4s' }}
                      >
                        {tenant.monthlyRent}
                      </span>
                      <span className="text-[10px]" style={{ color: C.sienna, fontFamily: SANS }}>
                        /mo
                      </span>
                    </div>
                    <div className="w-px h-3" style={{ background: C.border }} />
                    <div className="flex items-center gap-1">
                      <Clock size={9} style={{ color: C.sienna }} />
                      <span className="text-[10px]" style={{ color: C.sienna, fontFamily: SANS }}>
                        Until {tenant.leaseEnd}
                      </span>
                    </div>
                    {!tenant.balancePositive && (
                      <div
                        className="ml-auto flex items-center gap-1 px-2 py-0.5 rounded-full"
                        style={{ background: C.roseBg, border: `1px solid ${C.roseBorder}` }}
                      >
                        <AlertCircle size={9} style={{ color: C.roseText }} />
                        <span
                          className="text-[9px] font-bold"
                          style={{ color: C.roseText, fontFamily: NUM }}
                        >
                          Overdue
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
};
TenantsScreen.displayName = 'TenantsScreen';
