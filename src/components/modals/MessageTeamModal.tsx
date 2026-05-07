import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, MessageSquare } from 'lucide-react';
import { useAppContext } from '../../contexts/AppContext';
import { SERIF, SANS } from '../../lib/tokens';
import { BottomSheet, GoldBtn } from '../ui/SharedPrimitives';
import type { TeamMember } from '../../types/admin';

interface MessageTeamModalProps {
  open: boolean;
  member: TeamMember | null;
}

const QUICK_MESSAGES = [
  { id: 'qm-1', text: 'Can you check in on Unit 402 today?' },
  { id: 'qm-2', text: 'Please update the task status when done.' },
  { id: 'qm-3', text: 'A new request has been assigned to you.' },
  { id: 'qm-4', text: 'Great work on the recent tasks!' },
];

export const MessageTeamModal = ({ open, member }: MessageTeamModalProps) => {
  const { C, openModal } = useAppContext();
  const [messageText, setMessageText] = useState('');
  const [messageSent, setMessageSent] = useState(false);

  useEffect(() => {
    if (!open) {
      setMessageText('');
      setMessageSent(false);
    }
  }, [open]);

  if (!member) return null;
  return (
    <BottomSheet
      open={open}
      onClose={() => {
        openModal('team-detail');
        setMessageSent(false);
      }}
      title="Send Message"
    >
      <div className="p-5 space-y-4">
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
            <img src={member.avatar} alt={`${member.name} avatar`} className="w-full h-full" />
          </div>
          <div className="flex-1 min-w-0">
            <p
              className="text-sm font-semibold"
              style={{ color: C.espresso, fontFamily: SERIF, transition: 'color 0.4s' }}
            >
              {member.name}
            </p>
            <p className="text-[11px]" style={{ color: C.sienna, fontFamily: SANS }}>
              {member.role} · {member.department}
            </p>
          </div>
          <div
            className="w-2 h-2 rounded-full flex-shrink-0"
            style={{
              background:
                member.status === 'On Duty'
                  ? C.emeraldText
                  : member.status === 'Off Duty'
                    ? C.amberText
                    : C.skyText,
            }}
          />
        </div>

        <div>
          <p
            className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-2.5"
            style={{ color: C.sienna, fontFamily: SANS }}
          >
            Quick Messages
          </p>
          <div className="flex flex-col gap-2">
            {QUICK_MESSAGES.map(qm => (
              <button
                key={qm.id}
                onClick={() => setMessageText(qm.text)}
                className="text-left px-4 py-2.5 rounded-xl text-xs font-medium transition-all"
                style={
                  messageText === qm.text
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

        <div>
          <p
            className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-1.5"
            style={{ color: C.sienna, fontFamily: SANS }}
          >
            Compose
          </p>
          <textarea
            rows={3}
            value={messageText}
            onChange={e => setMessageText(e.target.value)}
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

        {messageSent ? (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 px-4 py-3.5 rounded-xl"
            style={{ background: C.emeraldBg, border: `1px solid ${C.emeraldBorder}` }}
          >
            <CheckCircle2 size={16} style={{ color: C.emeraldText, flexShrink: 0 }} />
            <p className="text-sm font-semibold" style={{ color: C.emeraldText, fontFamily: SANS }}>
              <span>Message sent to </span>
              <span>{member.name}</span>
            </p>
          </motion.div>
        ) : (
          <GoldBtn
            onClick={() => {
              if (messageText.trim()) setMessageSent(true);
            }}
            disabled={!messageText.trim()}
            className="w-full py-4 flex items-center justify-center gap-2"
            style={{ opacity: messageText.trim() ? 1 : 0.5 }}
          >
            <MessageSquare size={15} />
            <span>Send Message</span>
          </GoldBtn>
        )}
      </div>
    </BottomSheet>
  );
};
MessageTeamModal.displayName = 'MessageTeamModal';
