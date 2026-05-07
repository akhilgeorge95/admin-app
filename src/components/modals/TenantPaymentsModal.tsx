import { motion } from 'framer-motion';
import { AlertCircle, Calendar, Send } from 'lucide-react';
import { useAppContext } from '../../contexts/AppContext';
import { useStyleHelpers } from '../../lib/styleHelpers';
import { SERIF, SANS, NUM } from '../../lib/tokens';
import { Badge, BottomSheet, Divider } from '../ui/SharedPrimitives';
import { usePayments } from '../../api/payments';
import { fadeUp } from '../../lib/animations';

interface TenantPaymentsModalProps {
  open: boolean;
}

export const TenantPaymentsModal = ({ open }: TenantPaymentsModalProps) => {
  const { C, closeModal } = useAppContext();
  const { cardStyle, paymentStatusStyle } = useStyleHelpers();
  const { data: PAYMENT_RECORDS = [] } = usePayments({ enabled: open });
  const totalOverdue = PAYMENT_RECORDS.filter(p => p.status === 'Overdue').reduce(
    acc => acc + 1,
    0
  );
  return (
    <BottomSheet open={open} onClose={closeModal} title="Payment Processing">
      <div className="p-5 space-y-4">
        {/* Summary */}
        <div className="grid grid-cols-3 gap-2.5">
          {[
            {
              id: 'ps-1',
              label: 'Paid',
              value: `${PAYMENT_RECORDS.filter(p => p.status === 'Paid').length}`,
              color: C.emeraldText,
              bg: C.emeraldBg,
              border: C.emeraldBorder,
            },
            {
              id: 'ps-2',
              label: 'Pending',
              value: `${PAYMENT_RECORDS.filter(p => p.status === 'Pending').length}`,
              color: C.amberText,
              bg: C.amberBg,
              border: C.amberBorder,
            },
            {
              id: 'ps-3',
              label: 'Overdue',
              value: `${totalOverdue}`,
              color: C.roseText,
              bg: C.roseBg,
              border: C.roseBorder,
            },
          ].map(s => (
            <div
              key={s.id}
              className="rounded-2xl p-3 text-center border"
              style={{ background: s.bg, borderColor: s.border }}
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

        {/* Overdue Alert */}
        {totalOverdue > 0 && (
          <div
            className="rounded-2xl p-4 flex items-start gap-3"
            style={{ background: C.roseBg, border: `1px solid ${C.roseBorder}` }}
          >
            <AlertCircle size={18} style={{ color: C.roseText, flexShrink: 0, marginTop: 2 }} />
            <div>
              <p className="text-sm font-semibold" style={{ color: C.roseText, fontFamily: SANS }}>
                Overdue Payments Require Action
              </p>
              <p
                className="text-xs mt-0.5"
                style={{ color: C.roseText, fontFamily: SANS, opacity: 0.8 }}
              >
                Send automated reminders or issue formal notices to overdue tenants.
              </p>
            </div>
          </div>
        )}

        <Divider color={C.border} />

        {/* Payment Records */}
        <div className="space-y-3">
          {PAYMENT_RECORDS.map((payment, i) => {
            const ps = paymentStatusStyle(payment.status);
            return (
              <motion.div
                key={payment.id}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                className="rounded-2xl p-4"
                style={cardStyle}
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div>
                    <p
                      className="text-sm font-semibold"
                      style={{ color: C.espresso, fontFamily: SERIF, transition: 'color 0.4s' }}
                    >
                      {payment.tenantName}
                    </p>
                    <p className="text-[11px]" style={{ color: C.sienna, fontFamily: SANS }}>
                      <span>{payment.type}</span>
                      <span> · </span>
                      <span>{payment.month}</span>
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold" style={{ color: C.gold, fontFamily: NUM }}>
                      {payment.amount}
                    </p>
                    <Badge bg={ps.bg} color={ps.color} border={ps.border}>
                      {payment.status}
                    </Badge>
                  </div>
                </div>
                <div
                  className="flex items-center justify-between pt-2"
                  style={{ borderTop: `1px solid ${C.borderLight}` }}
                >
                  <div className="flex items-center gap-1.5">
                    <Calendar size={10} style={{ color: C.sienna }} />
                    <span className="text-[10px]" style={{ color: C.sienna, fontFamily: SANS }}>
                      Due: {payment.dueDate}
                    </span>
                  </div>
                  <span
                    className="text-[10px]"
                    style={{
                      color: payment.paidDate ? C.emeraldText : C.roseText,
                      fontFamily: SANS,
                      fontWeight: 600,
                    }}
                  >
                    {payment.paidDate ? `Paid: ${payment.paidDate}` : 'Awaiting payment'}
                  </span>
                </div>
                {payment.status === 'Overdue' && (
                  <button
                    className="w-full mt-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5"
                    style={{
                      background: C.roseBg,
                      color: C.roseText,
                      border: `1px solid ${C.roseBorder}`,
                      fontFamily: SANS,
                    }}
                  >
                    <Send size={11} />
                    <span>Send Reminder</span>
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
TenantPaymentsModal.displayName = 'TenantPaymentsModal';
