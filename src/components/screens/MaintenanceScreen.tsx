import { motion } from 'framer-motion';
import { CheckCircle2, Clock, Filter, Search, X } from 'lucide-react';
import { useAppContext } from '../../contexts/AppContext';
import { useStyleHelpers } from '../../lib/styleHelpers';
import { categoryIcon } from '../../lib/categoryIcon';
import { SERIF, SANS, NUM } from '../../lib/tokens';
import { Badge } from '../ui/SharedPrimitives';
import { useMaintenance, type MaintenanceRequest } from '../../api/maintenance';
import { fadeIn, scaleIn, slideInLeft } from '../../lib/animations';

interface MaintenanceScreenProps {
  searchQuery: string;
  setSearchQuery: (s: string) => void;
  filterStatus: string;
  filterPriority: string;
  maintenanceStatusFilter: string;
  setMaintenanceStatusFilter: (s: string) => void;
  setSelectedRequest: (r: MaintenanceRequest | null) => void;
}

export const MaintenanceScreen = ({
  searchQuery,
  setSearchQuery,
  filterStatus,
  filterPriority,
  maintenanceStatusFilter,
  setMaintenanceStatusFilter,
  setSelectedRequest,
}: MaintenanceScreenProps) => {
  const { C, openModal } = useAppContext();
  const { cardStyle, priorityStyle, requestStatusStyle } = useStyleHelpers();
  const { data: MAINTENANCE_REQUESTS = [], isLoading, error } = useMaintenance();
  const filtered = MAINTENANCE_REQUESTS.filter(r => {
    const statusMatch =
      maintenanceStatusFilter !== 'All'
        ? r.status === maintenanceStatusFilter
        : filterStatus === 'All' || r.status === filterStatus;
    return (
      statusMatch &&
      (filterPriority === 'All' || r.priority === filterPriority) &&
      (r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.tenant.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  });
  const statusCounts = {
    open: MAINTENANCE_REQUESTS.filter(r => r.status === 'Open').length,
    inProgress: MAINTENANCE_REQUESTS.filter(r => r.status === 'In Progress').length,
    escalated: MAINTENANCE_REQUESTS.filter(r => r.status === 'Escalated').length,
    resolved: MAINTENANCE_REQUESTS.filter(r => r.status === 'Resolved').length,
  };
  const statusTiles = [
    {
      id: 'sc-1',
      label: 'Open',
      count: statusCounts.open,
      color: C.amberText,
      bg: C.amberBg,
      border: C.amberBorder,
      filter: 'Open',
    },
    {
      id: 'sc-2',
      label: 'Active',
      count: statusCounts.inProgress,
      color: C.skyText,
      bg: C.skyBg,
      border: C.skyBorder,
      filter: 'In Progress',
    },
    {
      id: 'sc-3',
      label: 'Urgent',
      count: statusCounts.escalated,
      color: C.roseText,
      bg: C.roseBg,
      border: C.roseBorder,
      filter: 'Escalated',
    },
    {
      id: 'sc-4',
      label: 'Done',
      count: statusCounts.resolved,
      color: C.emeraldText,
      bg: C.emeraldBg,
      border: C.emeraldBorder,
      filter: 'Resolved',
    },
  ];
  if (isLoading)
    return (
      <div className="px-5 pt-10 text-sm" style={{ color: C.sienna, fontFamily: SANS }}>
        Loading maintenance requests…
      </div>
    );
  if (error)
    return (
      <div className="px-5 pt-10 text-sm" style={{ color: C.roseText, fontFamily: SANS }}>
        Could not load requests.
      </div>
    );
  return (
    <motion.div
      key="maintenance"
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
          Maintenance
        </h2>
        <p className="text-xs" style={{ color: C.sienna, fontFamily: SANS }}>
          Track and manage all service requests
        </p>

        <div className="grid grid-cols-4 gap-2 mt-4">
          {statusTiles.map((s, i) => {
            const isActive = maintenanceStatusFilter === s.filter;
            return (
              <motion.button
                key={s.id}
                custom={i}
                variants={scaleIn}
                initial="hidden"
                animate="visible"
                onClick={() => setMaintenanceStatusFilter(isActive ? 'All' : s.filter)}
                whileTap={{ scale: 0.92 }}
                className="rounded-xl p-2.5 text-center relative"
                style={{
                  background: isActive ? `${s.color}22` : s.bg,
                  border: `${isActive ? '2px' : '1px'} solid ${isActive ? s.color : s.border}`,
                  transition: 'background 0.3s, border-color 0.3s',
                }}
              >
                {isActive && (
                  <motion.div
                    layoutId="mainStatusDot"
                    className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full border-2"
                    style={{ background: s.color, borderColor: C.bg }}
                    transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                  />
                )}
                <p className="text-lg font-bold" style={{ fontFamily: NUM, color: s.color }}>
                  {s.count}
                </p>
                <p
                  className="text-[9px] font-semibold"
                  style={{ color: s.color, fontFamily: SANS, opacity: isActive ? 1 : 0.8 }}
                >
                  {s.label}
                </p>
              </motion.button>
            );
          })}
        </div>

        {maintenanceStatusFilter !== 'All' && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 mt-3"
          >
            <span
              className="text-[10px] font-semibold"
              style={{ color: C.sienna, fontFamily: SANS }}
            >
              Filtering:
            </span>
            <button
              onClick={() => setMaintenanceStatusFilter('All')}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold"
              style={{
                background: C.goldBg,
                color: C.gold,
                border: `1px solid ${C.goldBorder}`,
                fontFamily: SANS,
              }}
            >
              <span>{maintenanceStatusFilter}</span>
              <X size={9} />
            </button>
          </motion.div>
        )}

        <div className="flex gap-2 mt-4">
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
              placeholder="Search requests…"
              className="flex-1 text-sm bg-transparent outline-none"
              style={{ color: C.espresso, fontFamily: SANS }}
            />
          </div>
          <motion.button
            aria-label="Filter"
            onClick={() => openModal('filters')}
            whileTap={{ scale: 0.9 }}
            className="p-3 rounded-xl"
            style={{
              background: filterStatus !== 'All' || filterPriority !== 'All' ? C.goldBg : C.card,
              border: `1px solid ${
                filterStatus !== 'All' || filterPriority !== 'All' ? C.goldBorder : C.border
              }`,
              color: filterStatus !== 'All' || filterPriority !== 'All' ? C.gold : C.sienna,
              transition: 'background 0.4s',
            }}
          >
            <Filter size={16} />
          </motion.button>
        </div>
      </div>

      <div className="px-5 space-y-3">
        {filtered.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="rounded-2xl p-8 text-center"
            style={cardStyle}
          >
            <CheckCircle2 size={28} style={{ color: C.emeraldText, margin: '0 auto 12px' }} />
            <p
              className="text-sm font-semibold"
              style={{ color: C.espresso, fontFamily: SERIF, transition: 'color 0.4s' }}
            >
              No requests found
            </p>
            <p className="text-xs mt-1" style={{ color: C.sienna, fontFamily: SANS }}>
              All clear in this category
            </p>
          </motion.div>
        )}
        {filtered.map((req, i) => {
          const ps = priorityStyle(req.priority);
          const rs = requestStatusStyle(req.status);
          return (
            <motion.button
              key={req.id}
              custom={i}
              variants={slideInLeft}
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
                    transition: 'background 0.4s',
                  }}
                >
                  {categoryIcon(req.category)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <p
                      className="text-sm font-semibold leading-snug flex-1"
                      style={{
                        color: C.espresso,
                        fontFamily: SERIF,
                        transition: 'color 0.4s',
                      }}
                    >
                      {req.title}
                    </p>
                    <div className="flex flex-col items-end gap-1 flex-shrink-0">
                      <Badge bg={rs.bg} color={rs.color} border={rs.border}>
                        {req.status}
                      </Badge>
                      <Badge bg={ps.bg} color={ps.color} border={ps.border}>
                        {req.priority}
                      </Badge>
                    </div>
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
                    <div className="flex items-center gap-1.5">
                      <div
                        className="w-5 h-5 rounded-full overflow-hidden"
                        style={{ border: `1px solid ${C.border}` }}
                      >
                        <img
                          src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${req.assignedTo}`}
                          alt={req.assignedTo}
                          className="w-full h-full"
                        />
                      </div>
                      <span className="text-[10px]" style={{ color: C.sienna, fontFamily: SANS }}>
                        {req.assignedTo === 'Unassigned' ? (
                          <span style={{ color: C.amberText }}>Unassigned</span>
                        ) : (
                          req.assignedTo
                        )}
                      </span>
                    </div>
                    <div className="flex items-center gap-1" style={{ color: C.sienna }}>
                      <Clock size={10} />
                      <span className="text-[10px]" style={{ fontFamily: SANS }}>
                        {req.submittedDate}
                      </span>
                    </div>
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
MaintenanceScreen.displayName = 'MaintenanceScreen';
