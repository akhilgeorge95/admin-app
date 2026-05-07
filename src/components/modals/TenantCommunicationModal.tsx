import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle2 } from 'lucide-react';
import { useAppContext } from '../../contexts/AppContext';
import { SERIF, SANS } from '../../lib/tokens';
import { BottomSheet, GoldBtn } from '../ui/SharedPrimitives';
import type { Tenant } from '../../types/admin';

interface TenantCommunicationModalProps {
  open: boolean;
  tenant: Tenant | null;
}

const QUICK_MSGS = [
  { id: 'tqm-1', text: 'Your maintenance request has been received and assigned.' },
  { id: 'tqm-2', text: 'Your rent payment is due in 3 days. Please ensure timely payment.' },
  { id: 'tqm-3', text: 'Your lease is expiring soon. Please contact us to discuss renewal.' },
  { id: 'tqm-4', text: 'A scheduled inspection will take place in your unit next week.' },
];

export const TenantCommunicationModal = ({ open, tenant }: TenantCommunicationModalProps) => {
  const { C, openModal } = useAppContext();
  const [tenantMsgText, setTenantMsgText] = useState('');
  const [tenantMsgSent, setTenantMsgSent] = useState(false);

  useEffect(() => {
    if (!open) {
      setTenantMsgText('');
      setTenantMsgSent(false);
    }
  }, [open]);

  if (!tenant) return null;
  return (
    <BottomSheet
      open={open}
      onClose={() => {
        openModal('tenant-detail');
        setTenantMsgSent(false);
      }}
      title="Message Tenant"
    >
      <div className="p-5 space-y-4">
        {/* Recipient */}
        <div
          className="flex items-center gap-3 px-4 py-3 rounded-2xl"
          style={{
            background: C.heroGrad,
            border: `1px solid ${C.goldBorder}`,
            transition: 'background 0.4s',
          }}
        >
          <div
            className="w-10 h-10 rounded-xl overflow-hidden flex-shrink-0"
            style={{ border: `1.5px solid rgba(212,175,106,0.3)` }}
          >
            <img src={tenant.avatar} alt={`${tenant.name} avatar`} className="w-full h-full" />
          </div>
          <div className="flex-1 min-w-0">
            <p
              className="text-sm font-semibold"
              style={{ color: C.espresso, fontFamily: SERIF, transition: 'color 0.4s' }}
            >
              {tenant.name}
            </p>
            <p className="text-[11px]" style={{ color: C.sienna, fontFamily: SANS }}>
              <span>{tenant.unit}</span>
              <span> · </span>
              <span>{tenant.email}</span>
            </p>
          </div>
        </div>

        {/* Quick Messages */}
        <div>
          <p
            className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-2.5"
            style={{ color: C.sienna, fontFamily: SANS }}
          >
            Quick Messages
          </p>
          <div className="flex flex-col gap-2">
            {QUICK_MSGS.map(qm => (
              <button
                key={qm.id}
                onClick={() => setTenantMsgText(qm.text)}
                className="text-left px-4 py-2.5 rounded-xl text-xs font-medium transition-all"
                style={
                  tenantMsgText === qm.text
                    ? {
                        background: C.goldBg,
                        color: C.gold,
                        border: `1px solid ${C.goldBorder}`,
                        fontFamily: SANS,
                      }
                    : {
                        background: C.card,
                        color: C.umber,
                        border: `1px solid ${C.border}`,
                        fontFamily: SANS,
                        transition: 'background 0.4s',
                      }
                }
              >
                {qm.text}
              </button>
            ))}
          </div>
        </div>

        {/* Compose */}
        <div>
          <p
            className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-1.5"
            style={{ color: C.sienna, fontFamily: SANS }}
          >
            Compose
          </p>
          <textarea
            rows={3}
            value={tenantMsgText}
            onChange={e => setTenantMsgText(e.target.value)}
            placeholder="Type your message here…"
            className="w-full px-4 py-3 rounded-xl text-sm outline-none resize-none"
            style={{
              background: C.card,
              border: `1px solid ${C.border}`,
              color: C.espresso,
              fontFamily: SANS,
              transition: 'background 0.4s, border-color 0.4s',
            }}
          />
        </div>

        {tenantMsgSent ? (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 px-4 py-3.5 rounded-xl"
            style={{ background: C.emeraldBg, border: `1px solid ${C.emeraldBorder}` }}
          >
            <CheckCircle2 size={16} style={{ color: C.emeraldText, flexShrink: 0 }} />
            <p className="text-sm font-semibold" style={{ color: C.emeraldText, fontFamily: SANS }}>
              <span>Message sent to </span>
              <span>{tenant.name}</span>
            </p>
          </motion.div>
        ) : (
          <GoldBtn
            onClick={() => {
              if (tenantMsgText.trim()) setTenantMsgSent(true);
            }}
            disabled={!tenantMsgText.trim()}
            className="w-full py-4 flex items-center justify-center gap-2"
            style={{ opacity: tenantMsgText.trim() ? 1 : 0.5 }}
          >
            <Send size={15} />
            <span>Send Message</span>
          </GoldBtn>
        )}
      </div>
    </BottomSheet>
  );
};
TenantCommunicationModal.displayName = 'TenantCommunicationModal';
