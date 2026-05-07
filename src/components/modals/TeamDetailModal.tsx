import { Calendar, Hash, Mail, MessageSquare, Phone, Star, Wrench } from 'lucide-react';
import { useAppContext } from '../../contexts/AppContext';
import { useStyleHelpers } from '../../lib/styleHelpers';
import { SERIF, SANS, NUM } from '../../lib/tokens';
import { Badge, BottomSheet, GoldBtn } from '../ui/SharedPrimitives';
import type { TeamMember } from '../../types/admin';

interface TeamDetailModalProps {
  open: boolean;
  member: TeamMember | null;
}

export const TeamDetailModal = ({ open, member }: TeamDetailModalProps) => {
  const { C, isDark, closeModal, openModal } = useAppContext();
  const { cardStyle, teamStatusStyle } = useStyleHelpers();
  if (!member) return null;
  const ss = teamStatusStyle(member.status);
  const completionRate = Math.round(
    (member.completedTasks / (member.completedTasks + member.assignedTasks)) * 100
  );
  return (
    <BottomSheet open={open} onClose={closeModal} title="Team Member">
      <div className="p-5 space-y-5">
        <div
          className="rounded-2xl p-5"
          style={{
            background: C.heroGrad,
            border: `1px solid ${C.goldBorder}`,
            transition: 'background 0.4s',
          }}
        >
          <div className="flex items-center gap-4">
            <div
              className="w-16 h-16 rounded-2xl overflow-hidden"
              style={{ border: `2px solid rgba(212,175,106,0.3)` }}
            >
              <img src={member.avatar} alt={`${member.name} avatar`} className="w-full h-full" />
            </div>
            <div className="flex-1">
              <h3
                className="text-xl font-bold"
                style={{ fontFamily: SERIF, color: C.espresso, transition: 'color 0.4s' }}
              >
                {member.name}
              </h3>
              <p className="text-sm" style={{ color: C.umber, fontFamily: SANS }}>
                {member.role}
              </p>
              <div className="flex items-center gap-2 mt-1.5">
                <Badge bg={ss.bg} color={ss.color} border={ss.border}>
                  {member.status}
                </Badge>
                <span className="text-[10px]" style={{ color: C.sienna, fontFamily: SANS }}>
                  {member.department}
                </span>
              </div>
            </div>
          </div>
          <div
            className="flex items-center gap-1.5 mt-4 px-3 py-2 rounded-xl"
            style={{ background: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.6)' }}
          >
            <Star size={13} style={{ color: C.gold }} />
            <span className="text-sm font-bold" style={{ color: C.gold, fontFamily: SERIF }}>
              {member.rating}
            </span>
            <span className="text-xs" style={{ color: C.sienna, fontFamily: SANS }}>
              · Resident Rating
            </span>
            <span className="mx-2" style={{ color: C.border }}>
              ·
            </span>
            <span className="text-xs" style={{ color: C.sienna, fontFamily: SANS }}>
              Joined {member.joinDate}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          {[
            {
              id: 'ts-1',
              label: 'Active',
              value: `${member.assignedTasks}`,
              color: C.amberText,
              bg: C.amberBg,
              border: C.amberBorder,
            },
            {
              id: 'ts-2',
              label: 'Completed',
              value: `${member.completedTasks}`,
              color: C.emeraldText,
              bg: C.emeraldBg,
              border: C.emeraldBorder,
            },
            {
              id: 'ts-3',
              label: 'Success Rate',
              value: `${completionRate}%`,
              color: C.skyText,
              bg: C.skyBg,
              border: C.skyBorder,
            },
          ].map(stat => (
            <div
              key={stat.id}
              className="rounded-2xl p-3 text-center border"
              style={{
                background: stat.bg,
                borderColor: stat.border,
                transition: 'background 0.4s',
              }}
            >
              <p className="text-xl font-bold" style={{ fontFamily: NUM, color: stat.color }}>
                {stat.value}
              </p>
              <p
                className="text-[10px] font-semibold"
                style={{ color: stat.color, fontFamily: SANS, opacity: 0.8 }}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl overflow-hidden" style={cardStyle}>
          {[
            { id: 'td-1', icon: <Mail size={14} />, label: 'Email', value: member.email },
            { id: 'td-2', icon: <Phone size={14} />, label: 'Phone', value: member.phone },
            {
              id: 'td-3',
              icon: <Wrench size={14} />,
              label: 'Specialty',
              value: member.specialty,
            },
            {
              id: 'td-4',
              icon: <Hash size={14} />,
              label: 'Department',
              value: member.department,
            },
          ].map((row, i) => (
            <div
              key={row.id}
              className="flex items-center gap-3 px-4 py-3.5"
              style={{ borderBottom: i < 3 ? `1px solid ${C.borderLight}` : 'none' }}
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

        <div className="grid grid-cols-2 gap-2.5">
          <button
            onClick={() => openModal('message-team')}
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
            onClick={() => openModal('assign-task')}
            className="flex items-center justify-center gap-2 py-3 w-full"
          >
            <Calendar size={14} />
            <span>Assign Task</span>
          </GoldBtn>
        </div>
      </div>
    </BottomSheet>
  );
};
TeamDetailModal.displayName = 'TeamDetailModal';
