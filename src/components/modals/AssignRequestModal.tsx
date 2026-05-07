import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, Droplets, RefreshCw, Shield, Wrench, Zap } from 'lucide-react';
import { useAppContext } from '../../contexts/AppContext';
import { useStyleHelpers } from '../../lib/styleHelpers';
import { goldGrad, SERIF, SANS } from '../../lib/tokens';
import { Badge, BottomSheet, GoldBtn } from '../ui/SharedPrimitives';
import { TEAM_MEMBERS } from '../generated/AdminDashboard';
import type { MaintenanceRequest } from '../../types/admin';

interface AssignRequestModalProps {
  open: boolean;
  request: MaintenanceRequest | null;
}

const categoryIcon = (cat: MaintenanceRequest['category']) => {
  if (cat === 'Electrical') return <Zap size={15} />;
  if (cat === 'Plumbing') return <Droplets size={15} />;
  if (cat === 'HVAC') return <RefreshCw size={15} />;
  if (cat === 'Security') return <Shield size={15} />;
  return <Wrench size={15} />;
};

export const AssignRequestModal = ({ open, request }: AssignRequestModalProps) => {
  const { C, openModal } = useAppContext();
  const { cardStyle, priorityStyle, teamStatusStyle } = useStyleHelpers();
  const [assignedTechName, setAssignedTechName] = useState('');
  const [requestAssigned, setRequestAssigned] = useState(false);

  useEffect(() => {
    if (!open) {
      setAssignedTechName('');
      setRequestAssigned(false);
    }
  }, [open]);

  if (!request) return null;
  const ps = priorityStyle(request.priority);
  return (
    <BottomSheet
      open={open}
      onClose={() => {
        openModal('maintenance-detail');
        setRequestAssigned(false);
        setAssignedTechName('');
      }}
      title="Assign Request"
    >
      <div className="p-5 space-y-5">
        <div
          className="rounded-2xl p-4 flex items-start gap-3"
          style={{
            background: C.heroGrad,
            border: `1px solid ${C.goldBorder}`,
            transition: 'background 0.4s',
          }}
        >
          <div
            className="p-2.5 rounded-xl flex-shrink-0"
            style={{ background: ps.bg, color: ps.color, border: `1px solid ${ps.border}` }}
          >
            {categoryIcon(request.category)}
          </div>
          <div className="flex-1 min-w-0">
            <p
              className="text-sm font-bold leading-snug"
              style={{ fontFamily: SERIF, color: C.espresso, transition: 'color 0.4s' }}
            >
              {request.title}
            </p>
            <p className="text-xs mt-0.5" style={{ color: C.sienna, fontFamily: SANS }}>
              <span>{request.unit}</span>
              <span> · </span>
              <span>{request.property}</span>
            </p>
          </div>
        </div>

        <div>
          <p
            className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-3"
            style={{ color: C.sienna, fontFamily: SANS }}
          >
            Select Team Member
          </p>
          <div className="space-y-2.5">
            {TEAM_MEMBERS.map(member => {
              const ss = teamStatusStyle(member.status);
              const isSelected = assignedTechName === member.name;
              return (
                <motion.button
                  key={member.id}
                  onClick={() => setAssignedTechName(isSelected ? '' : member.name)}
                  whileTap={{ scale: 0.98 }}
                  className="w-full text-left rounded-2xl p-3.5 flex items-center gap-3"
                  style={
                    isSelected
                      ? {
                          background: C.goldBg,
                          border: `2px solid ${C.goldBorder}`,
                          transition: 'background 0.3s',
                        }
                      : { ...cardStyle, border: `1px solid ${C.border}` }
                  }
                >
                  <div className="relative flex-shrink-0">
                    <div
                      className="w-10 h-10 rounded-xl overflow-hidden"
                      style={{
                        border: `1.5px solid ${isSelected ? C.goldBorder : C.border}`,
                      }}
                    >
                      <img
                        src={member.avatar}
                        alt={`${member.name} avatar`}
                        className="w-full h-full"
                      />
                    </div>
                    <div
                      className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2"
                      style={{
                        background:
                          member.status === 'On Duty'
                            ? C.emeraldText
                            : member.status === 'Off Duty'
                              ? C.amberText
                              : C.skyText,
                        borderColor: C.card,
                      }}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p
                      className="text-sm font-semibold"
                      style={{
                        color: isSelected ? C.gold : C.espresso,
                        fontFamily: SERIF,
                        transition: 'color 0.3s',
                      }}
                    >
                      {member.name}
                    </p>
                    <p className="text-[11px]" style={{ color: C.sienna, fontFamily: SANS }}>
                      {member.role}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-1.5">
                    <Badge bg={ss.bg} color={ss.color} border={ss.border}>
                      {member.status}
                    </Badge>
                    <span
                      className="text-[9px] font-medium"
                      style={{ color: C.sienna, fontFamily: SANS }}
                    >
                      <span style={{ color: C.amberText, fontWeight: 700 }}>
                        {member.assignedTasks}
                      </span>
                      <span> active</span>
                    </span>
                  </div>
                  {isSelected && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ background: goldGrad }}
                    >
                      <CheckCircle2 size={12} style={{ color: '#FAF7F2' }} />
                    </motion.div>
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>

        {requestAssigned ? (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 px-4 py-3.5 rounded-xl"
            style={{ background: C.emeraldBg, border: `1px solid ${C.emeraldBorder}` }}
          >
            <CheckCircle2 size={16} style={{ color: C.emeraldText, flexShrink: 0 }} />
            <p className="text-sm font-semibold" style={{ color: C.emeraldText, fontFamily: SANS }}>
              <span>Task assigned to </span>
              <span>{assignedTechName}</span>
            </p>
          </motion.div>
        ) : (
          <GoldBtn
            onClick={() => {
              if (assignedTechName) setRequestAssigned(true);
            }}
            disabled={!assignedTechName}
            className="w-full py-4 flex items-center justify-center gap-2"
            style={{ opacity: assignedTechName ? 1 : 0.5 }}
          >
            <Calendar size={15} />
            <span>Assign Task</span>
          </GoldBtn>
        )}
      </div>
    </BottomSheet>
  );
};
AssignRequestModal.displayName = 'AssignRequestModal';
