import { motion } from 'framer-motion';
import { Handshake, AlertTriangle } from 'lucide-react';
import { useAppContext } from '../../contexts/AppContext';
import { useStyleHelpers } from '../../lib/styleHelpers';
import { goldGrad, SERIF, SANS, NUM } from '../../lib/tokens';
import { Badge, BottomSheet, Divider } from '../ui/SharedPrimitives';
import { useLeases } from '../../api/leases';
import { fadeUp } from '../../lib/animations';

interface TenantLeaseModalProps {
  open: boolean;
}

export const TenantLeaseModal = ({ open }: TenantLeaseModalProps) => {
  const { C, closeModal } = useAppContext();
  const { cardStyle, leaseStatusStyle } = useStyleHelpers();
  const { data: LEASE_AGREEMENTS = [] } = useLeases({ enabled: open });
  return (
    <BottomSheet open={open} onClose={closeModal} title="Lease Agreements">
      <div className="p-5 space-y-4">
        {/* Summary Stats */}
        <div className="grid grid-cols-3 gap-2.5">
          {[
            {
              id: 'ls-1',
              label: 'Active',
              value: `${LEASE_AGREEMENTS.filter(l => l.status === 'Active').length}`,
              color: C.emeraldText,
              bg: C.emeraldBg,
              border: C.emeraldBorder,
            },
            {
              id: 'ls-2',
              label: 'Expiring',
              value: `${LEASE_AGREEMENTS.filter(l => l.status === 'Expiring Soon').length}`,
              color: C.amberText,
              bg: C.amberBg,
              border: C.amberBorder,
            },
            {
              id: 'ls-3',
              label: 'Expired',
              value: `${LEASE_AGREEMENTS.filter(l => l.status === 'Expired').length}`,
              color: C.roseText,
              bg: C.roseBg,
              border: C.roseBorder,
            },
          ].map(s => (
            <div
              key={s.id}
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
            </div>
          ))}
        </div>

        <Divider color={C.border} />

        {/* Lease List */}
        <div className="space-y-3">
          {LEASE_AGREEMENTS.map((lease, i) => {
            const ls = leaseStatusStyle(lease.status);
            return (
              <motion.div
                key={lease.id}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                className="rounded-2xl p-4"
                style={cardStyle}
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <p
                      className="text-sm font-semibold"
                      style={{ color: C.espresso, fontFamily: SERIF, transition: 'color 0.4s' }}
                    >
                      {lease.tenantName}
                    </p>
                    <p className="text-[11px]" style={{ color: C.sienna, fontFamily: SANS }}>
                      <span>{lease.unit}</span>
                      <span> · </span>
                      <span>{lease.property}</span>
                    </p>
                  </div>
                  <Badge bg={ls.bg} color={ls.color} border={ls.border}>
                    {lease.status}
                  </Badge>
                </div>
                <div
                  className="grid grid-cols-2 gap-2 text-xs"
                  style={{ borderTop: `1px solid ${C.borderLight}`, paddingTop: 10 }}
                >
                  <div>
                    <p
                      className="text-[9px] font-semibold uppercase tracking-[0.15em]"
                      style={{ color: C.sienna, fontFamily: SANS }}
                    >
                      Period
                    </p>
                    <p
                      className="font-medium mt-0.5"
                      style={{ color: C.umber, fontFamily: SANS, transition: 'color 0.4s' }}
                    >
                      {lease.startDate} – {lease.endDate}
                    </p>
                  </div>
                  <div>
                    <p
                      className="text-[9px] font-semibold uppercase tracking-[0.15em]"
                      style={{ color: C.sienna, fontFamily: SANS }}
                    >
                      Monthly Rent
                    </p>
                    <p className="font-bold mt-0.5" style={{ color: C.gold, fontFamily: NUM }}>
                      {lease.monthlyRent}
                    </p>
                  </div>
                  <div>
                    <p
                      className="text-[9px] font-semibold uppercase tracking-[0.15em]"
                      style={{ color: C.sienna, fontFamily: SANS }}
                    >
                      Security Deposit
                    </p>
                    <p
                      className="font-medium mt-0.5"
                      style={{ color: C.umber, fontFamily: SANS, transition: 'color 0.4s' }}
                    >
                      {lease.securityDeposit}
                    </p>
                  </div>
                  <div>
                    <p
                      className="text-[9px] font-semibold uppercase tracking-[0.15em]"
                      style={{ color: C.sienna, fontFamily: SANS }}
                    >
                      Renewal
                    </p>
                    <p
                      className="font-medium mt-0.5"
                      style={{
                        color: lease.renewalOffered ? C.emeraldText : C.sienna,
                        fontFamily: SANS,
                      }}
                    >
                      {lease.renewalOffered ? 'Offered ✓' : 'Not offered'}
                    </p>
                  </div>
                </div>
                {lease.status === 'Expiring Soon' && (
                  <button
                    className="w-full mt-3 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5"
                    style={{ background: goldGrad, color: '#FAF7F2', fontFamily: SANS }}
                  >
                    <Handshake size={13} />
                    <span>Send Renewal Offer</span>
                  </button>
                )}
                {lease.status === 'Expired' && (
                  <button
                    className="w-full mt-3 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5"
                    style={{
                      background: C.roseBg,
                      color: C.roseText,
                      border: `1px solid ${C.roseBorder}`,
                      fontFamily: SANS,
                    }}
                  >
                    <AlertTriangle size={13} />
                    <span>Review & Take Action</span>
                  </button>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </BottomSheet>
  );
};
TenantLeaseModal.displayName = 'TenantLeaseModal';
