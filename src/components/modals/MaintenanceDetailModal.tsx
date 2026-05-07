import {
  AlertCircle,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  Edit2,
  MessageSquare,
  User,
  Users,
  Wrench,
} from 'lucide-react';
import { useAppContext } from '../../contexts/AppContext';
import { useStyleHelpers } from '../../lib/styleHelpers';
import { SERIF, SANS } from '../../lib/tokens';
import { Badge, BottomSheet, GoldBtn } from '../ui/SharedPrimitives';
import { useTeam } from '../../api/team';
import type { MaintenanceRequest, TeamMember } from '../../types/admin';

interface MaintenanceDetailModalProps {
  open: boolean;
  request: MaintenanceRequest | null;
  setSelectedTeamMember: (m: TeamMember | null) => void;
}

export const MaintenanceDetailModal = ({
  open,
  request,
  setSelectedTeamMember,
}: MaintenanceDetailModalProps) => {
  const { C, openModal } = useAppContext();
  const { cardStyle, priorityStyle, requestStatusStyle } = useStyleHelpers();
  const { data: TEAM_MEMBERS = [] } = useTeam({ enabled: open });
  if (!request) return null;
  const ps = priorityStyle(request.priority);
  const rs = requestStatusStyle(request.status);
  return (
    <BottomSheet open={open} onClose={() => openModal('team-detail')} title="Request Detail">
      <div className="p-5 space-y-5">
        <div
          className="rounded-2xl p-5"
          style={{
            background: C.heroGrad,
            border: `1px solid ${C.goldBorder}`,
            transition: 'background 0.4s',
          }}
        >
          <div className="flex items-start justify-between gap-3 mb-3">
            <h3
              className="text-lg font-bold leading-tight flex-1"
              style={{ fontFamily: SERIF, color: C.espresso, transition: 'color 0.4s' }}
            >
              {request.title}
            </h3>
            <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
              <Badge bg={rs.bg} color={rs.color} border={rs.border}>
                {request.status}
              </Badge>
              <Badge bg={ps.bg} color={ps.color} border={ps.border}>
                {request.priority} Priority
              </Badge>
            </div>
          </div>
          <p className="text-sm leading-relaxed" style={{ color: C.umber, fontFamily: SANS }}>
            {request.description}
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden" style={cardStyle}>
          {[
            { id: 'md-1', icon: <User size={14} />, label: 'Tenant', value: request.tenant },
            {
              id: 'md-2',
              icon: <Building2 size={14} />,
              label: 'Location',
              value: `${request.unit} · ${request.property}`,
            },
            {
              id: 'md-3',
              icon: <Wrench size={14} />,
              label: 'Category',
              value: request.category,
            },
            {
              id: 'md-4',
              icon: <Calendar size={14} />,
              label: 'Submitted',
              value: request.submittedDate,
            },
            { id: 'md-5', icon: <Clock size={14} />, label: 'Due Date', value: request.dueDate },
          ].map((row, i) => (
            <div
              key={row.id}
              className="flex items-center gap-3 px-4 py-3.5"
              style={{ borderBottom: i < 4 ? `1px solid ${C.borderLight}` : 'none' }}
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

        <div>
          <p
            className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-2.5"
            style={{ color: C.sienna, fontFamily: SANS }}
          >
            Assigned Technician
          </p>
          {request.assignedTo === 'Unassigned' ? (
            <div className="space-y-3">
              <div
                className="rounded-2xl p-4 flex items-center gap-3"
                style={{ background: C.amberBg, border: `1px solid ${C.amberBorder}` }}
              >
                <AlertCircle size={18} style={{ color: C.amberText }} />
                <div>
                  <p
                    className="text-sm font-semibold"
                    style={{ color: C.amberText, fontFamily: SANS }}
                  >
                    Not yet assigned
                  </p>
                  <p
                    className="text-xs"
                    style={{ color: C.amberText, fontFamily: SANS, opacity: 0.7 }}
                  >
                    Assign a team member to this request
                  </p>
                </div>
              </div>
              <GoldBtn
                onClick={() => openModal('assign-request')}
                className="w-full flex items-center justify-center gap-2 py-3"
              >
                <Users size={14} />
                <span>Assign to Team Member</span>
              </GoldBtn>
            </div>
          ) : (
            <div className="rounded-2xl p-4 flex items-center gap-3" style={cardStyle}>
              <div
                className="w-10 h-10 rounded-xl overflow-hidden flex-shrink-0"
                style={{ border: `1.5px solid rgba(212,175,106,0.3)` }}
              >
                <img
                  src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${request.assignedTo}`}
                  alt={request.assignedTo}
                  className="w-full h-full"
                />
              </div>
              <div className="flex-1">
                <p
                  className="text-sm font-semibold"
                  style={{ color: C.espresso, fontFamily: SERIF, transition: 'color 0.4s' }}
                >
                  {request.assignedTo}
                </p>
                <p className="text-xs" style={{ color: C.sienna, fontFamily: SANS }}>
                  Facilities Team
                </p>
              </div>
              <button
                aria-label="Message team"
                onClick={() => {
                  const member = TEAM_MEMBERS.find(m => m.name === request.assignedTo);
                  if (member) setSelectedTeamMember(member);
                  openModal('message-team');
                }}
                className="p-2 rounded-xl"
                style={{
                  background: C.skyBg,
                  color: C.skyText,
                  border: `1px solid ${C.skyBorder}`,
                }}
              >
                <MessageSquare size={13} />
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            onClick={() => openModal('assign-request')}
            className="flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold"
            style={{
              background: C.skyBg,
              color: C.skyText,
              border: `1px solid ${C.skyBorder}`,
              fontFamily: SANS,
            }}
          >
            <Edit2 size={14} />
            <span>{request.assignedTo === 'Unassigned' ? 'Assign' : 'Reassign'}</span>
          </button>
          <GoldBtn className="flex items-center justify-center gap-2 py-3 w-full">
            <CheckCircle2 size={14} />
            <span>Mark Resolved</span>
          </GoldBtn>
        </div>

        {request.status !== 'Escalated' && (
          <button
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium"
            style={{
              background: C.roseBg,
              color: C.roseText,
              border: `1px solid ${C.roseBorder}`,
              fontFamily: SANS,
            }}
          >
            <AlertCircle size={14} />
            <span>Escalate Request</span>
          </button>
        )}
      </div>
    </BottomSheet>
  );
};
MaintenanceDetailModal.displayName = 'MaintenanceDetailModal';
