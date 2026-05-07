import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  PhoneCall,
  MessageSquare,
  ReceiptText,
  FileSignature,
  AlertTriangle,
  Info,
} from 'lucide-react';
import { useAppContext } from '../../contexts/AppContext';
import { useStyleHelpers } from '../../lib/styleHelpers';
import { SERIF, SANS, NUM } from '../../lib/tokens';
import { Badge, BottomSheet, GoldBtn } from '../ui/SharedPrimitives';
import type { Tenant } from '../../types/admin';

interface TenantDetailModalProps {
  open: boolean;
  tenant: Tenant | null;
}

export const TenantDetailModal = ({ open, tenant }: TenantDetailModalProps) => {
  const { C, isDark, closeModal, openModal } = useAppContext();
  const { cardStyle, tenantStatusStyle } = useStyleHelpers();
  if (!tenant) return null;
  const ss = tenantStatusStyle(tenant.status);
  const scoreColor =
    tenant.paymentHistory >= 90
      ? C.emeraldText
      : tenant.paymentHistory >= 70
        ? C.amberText
        : C.roseText;
  const scoreBg =
    tenant.paymentHistory >= 90 ? C.emeraldBg : tenant.paymentHistory >= 70 ? C.amberBg : C.roseBg;
  return (
    <BottomSheet open={open} onClose={closeModal} title="Tenant Profile">
      <div className="p-5 space-y-5">
        {/* Hero */}
        <div
          className="rounded-2xl p-5"
          style={{
            background: C.heroGrad,
            border: `1px solid ${C.goldBorder}`,
            transition: 'background 0.4s',
          }}
        >
          <div className="flex items-start gap-4">
            <div className="relative flex-shrink-0">
              <div
                className="w-16 h-16 rounded-2xl overflow-hidden"
                style={{ border: `2px solid rgba(212,175,106,0.3)` }}
              >
                <img src={tenant.avatar} alt={`${tenant.name} avatar`} className="w-full h-full" />
              </div>
            </div>
            <div className="flex-1">
              <h3
                className="text-xl font-bold"
                style={{ fontFamily: SERIF, color: C.espresso, transition: 'color 0.4s' }}
              >
                {tenant.name}
              </h3>
              <p className="text-xs mt-0.5" style={{ color: C.sienna, fontFamily: SANS }}>
                <span>{tenant.unit}</span>
                <span> · </span>
                <span>{tenant.property}</span>
              </p>
              <div className="flex items-center gap-2 mt-2">
                <Badge bg={ss.bg} color={ss.color} border={ss.border}>
                  {tenant.status}
                </Badge>
                <span className="text-[10px]" style={{ color: C.sienna, fontFamily: SANS }}>
                  Since {tenant.moveInDate}
                </span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2.5 mt-4">
            {[
              {
                id: 'td-s1',
                label: 'Monthly Rent',
                value: tenant.monthlyRent,
                color: C.gold,
                bg: C.goldBg,
                border: C.goldBorder,
              },
              {
                id: 'td-s2',
                label: 'Balance',
                value: tenant.balance,
                color: tenant.balancePositive ? C.emeraldText : C.roseText,
                bg: tenant.balancePositive ? C.emeraldBg : C.roseBg,
                border: tenant.balancePositive ? C.emeraldBorder : C.roseBorder,
              },
              {
                id: 'td-s3',
                label: 'Lease End',
                value: tenant.leaseEnd,
                color: C.skyText,
                bg: C.skyBg,
                border: C.skyBorder,
              },
              {
                id: 'td-s4',
                label: 'Open Requests',
                value: `${tenant.openRequests}`,
                color: tenant.openRequests > 0 ? C.amberText : C.emeraldText,
                bg: tenant.openRequests > 0 ? C.amberBg : C.emeraldBg,
                border: tenant.openRequests > 0 ? C.amberBorder : C.emeraldBorder,
              },
            ].map(s => (
              <div
                key={s.id}
                className="rounded-2xl p-3.5 border"
                style={{ background: s.bg, borderColor: s.border, transition: 'background 0.4s' }}
              >
                <p
                  className="text-base font-bold leading-none"
                  style={{ fontFamily: NUM, color: s.color }}
                >
                  {s.value}
                </p>
                <p
                  className="text-[10px] font-semibold mt-1"
                  style={{ color: s.color, fontFamily: SANS, opacity: 0.8 }}
                >
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Info */}
        <div className="rounded-2xl overflow-hidden" style={cardStyle}>
          {[
            { id: 'tc-1', icon: <Mail size={14} />, label: 'Email', value: tenant.email },
            { id: 'tc-2', icon: <Phone size={14} />, label: 'Phone', value: tenant.phone },
            {
              id: 'tc-3',
              icon: <PhoneCall size={14} />,
              label: 'Emergency Contact',
              value: `${tenant.emergencyContact} · ${tenant.emergencyPhone}`,
            },
          ].map((row, i) => (
            <div
              key={row.id}
              className="flex items-center gap-3 px-4 py-3.5"
              style={{ borderBottom: i < 2 ? `1px solid ${C.borderLight}` : 'none' }}
            >
              <div
                className="p-2 rounded-xl flex-shrink-0"
                style={{ background: C.goldBg, color: C.gold }}
              >
                {row.icon}
              </div>
              <div>
                <p
                  className="text-[10px] font-semibold"
                  style={{ color: C.sienna, fontFamily: SANS }}
                >
                  {row.label}
                </p>
                <p
                  className="text-sm font-medium"
                  style={{ color: C.espresso, fontFamily: SANS, transition: 'color 0.4s' }}
                >
                  {row.value}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Payment History Score */}
        <div
          className="rounded-2xl p-4"
          style={{
            background: scoreBg,
            border: `1px solid ${scoreColor}30`,
            transition: 'background 0.4s',
          }}
        >
          <div className="flex items-center justify-between mb-3">
            <p
              className="text-sm font-semibold"
              style={{ color: C.espresso, fontFamily: SERIF, transition: 'color 0.4s' }}
            >
              Payment Reliability
            </p>
            <p className="text-2xl font-bold" style={{ fontFamily: NUM, color: scoreColor }}>
              {tenant.paymentHistory}%
            </p>
          </div>
          <div
            className="h-2 rounded-full overflow-hidden"
            style={{ background: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)' }}
          >
            <motion.div
              className="h-full rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${tenant.paymentHistory}%` }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              style={{ background: scoreColor }}
            />
          </div>
          <p
            className="text-[10px] mt-1.5"
            style={{ color: scoreColor, fontFamily: SANS, opacity: 0.7 }}
          >
            {tenant.paymentHistory >= 90
              ? 'Excellent payment record'
              : tenant.paymentHistory >= 70
                ? 'Good standing — monitor'
                : 'High risk — immediate action required'}
          </p>
        </div>

        {/* Admin Notes */}
        {tenant.notes && (
          <div
            className="rounded-2xl p-4"
            style={{
              background: C.elevated,
              border: `1px solid ${C.border}`,
              transition: 'background 0.4s',
            }}
          >
            <div className="flex items-center gap-2 mb-2">
              <Info size={13} style={{ color: C.sienna }} />
              <p
                className="text-[10px] font-semibold tracking-[0.15em] uppercase"
                style={{ color: C.sienna, fontFamily: SANS }}
              >
                Admin Notes
              </p>
            </div>
            <p
              className="text-sm leading-relaxed"
              style={{ color: C.umber, fontFamily: SANS, transition: 'color 0.4s' }}
            >
              {tenant.notes}
            </p>
          </div>
        )}

        {/* Actions */}
        <div className="grid grid-cols-2 gap-2.5">
          <button
            onClick={() => openModal('tenant-communication')}
            className="flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold"
            style={{
              background: C.skyBg,
              color: C.skyText,
              border: `1px solid ${C.skyBorder}`,
              fontFamily: SANS,
            }}
          >
            <MessageSquare size={14} />
            <span>Message</span>
          </button>
          <GoldBtn
            onClick={() => openModal('tenant-payments')}
            className="flex items-center justify-center gap-2 py-3 w-full"
          >
            <ReceiptText size={14} />
            <span>Payments</span>
          </GoldBtn>
        </div>
        <button
          onClick={() => openModal('tenant-lease')}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium"
          style={{
            background: C.violetBg,
            color: C.violetText,
            border: `1px solid ${C.violetBorder}`,
            fontFamily: SANS,
          }}
        >
          <FileSignature size={14} />
          <span>View Lease Agreement</span>
        </button>
        {(tenant.status === 'Late' || tenant.status === 'Delinquent') && (
          <button
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium"
            style={{
              background: C.roseBg,
              color: C.roseText,
              border: `1px solid ${C.roseBorder}`,
              fontFamily: SANS,
            }}
          >
            <AlertTriangle size={14} />
            <span>Issue Formal Notice</span>
          </button>
        )}
      </div>
    </BottomSheet>
  );
};
TenantDetailModal.displayName = 'TenantDetailModal';
