import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle2 } from 'lucide-react';
import { useAppContext } from '../../contexts/AppContext';
import { SERIF, SANS } from '../../lib/tokens';
import { BottomSheet, GoldBtn } from '../ui/SharedPrimitives';
import type { TeamMember } from '../../types/admin';

interface AssignTaskModalProps {
  open: boolean;
  member: TeamMember | null;
}

const TASK_TEMPLATES = [
  {
    id: 'tt-1',
    title: 'Inspect Unit HVAC',
    desc: 'Full HVAC inspection and filter replacement.',
    priority: 'High',
  },
  {
    id: 'tt-2',
    title: 'Lobby Cleaning Audit',
    desc: 'Verify cleanliness standards in all common areas.',
    priority: 'Low',
  },
  {
    id: 'tt-3',
    title: 'Lease Document Review',
    desc: 'Review and countersign pending lease agreements.',
    priority: 'Medium',
  },
];

export const AssignTaskModal = ({ open, member }: AssignTaskModalProps) => {
  const { C, openModal } = useAppContext();
  const [taskTitle, setTaskTitle] = useState('');
  const [taskDesc, setTaskDesc] = useState('');
  const [taskDue, setTaskDue] = useState('');
  const [taskPriority, setTaskPriority] = useState('Medium');
  const [taskAssigned, setTaskAssigned] = useState(false);

  useEffect(() => {
    if (!open) {
      setTaskTitle('');
      setTaskDesc('');
      setTaskDue('');
      setTaskPriority('Medium');
      setTaskAssigned(false);
    }
  }, [open]);

  if (!member) return null;
  const PRIORITIES = [
    { id: 'p-1', label: 'High', color: C.roseText, bg: C.roseBg, border: C.roseBorder },
    { id: 'p-2', label: 'Medium', color: C.amberText, bg: C.amberBg, border: C.amberBorder },
    { id: 'p-3', label: 'Low', color: C.skyText, bg: C.skyBg, border: C.skyBorder },
  ];
  return (
    <BottomSheet
      open={open}
      onClose={() => {
        openModal('team-detail');
        setTaskAssigned(false);
      }}
      title="Assign Task"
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
              className="text-[10px] font-semibold tracking-[0.15em] uppercase mb-0.5"
              style={{ color: C.sienna, fontFamily: SANS }}
            >
              Assigning to
            </p>
            <p
              className="text-sm font-semibold"
              style={{ color: C.espresso, fontFamily: SERIF, transition: 'color 0.4s' }}
            >
              {member.name}
            </p>
            <p className="text-[11px]" style={{ color: C.sienna, fontFamily: SANS }}>
              {member.role}
            </p>
          </div>
          <div className="text-center">
            <p className="text-xs font-bold" style={{ color: C.amberText, fontFamily: SANS }}>
              {member.assignedTasks}
            </p>
            <p className="text-[9px]" style={{ color: C.sienna, fontFamily: SANS }}>
              active
            </p>
          </div>
        </div>

        <div>
          <p
            className="text-[10px] font-semibold tracking-[0.2em] uppercase mb-2.5"
            style={{ color: C.sienna, fontFamily: SANS }}
          >
            Templates
          </p>
          <div className="flex flex-col gap-2">
            {TASK_TEMPLATES.map(tt => (
              <button
                key={tt.id}
                onClick={() => {
                  setTaskTitle(tt.title);
                  setTaskDesc(tt.desc);
                  setTaskPriority(tt.priority);
                }}
                className="text-left px-4 py-3 rounded-xl transition-all"
                style={
                  taskTitle === tt.title
                    ? { background: C.goldBg, border: `1px solid ${C.goldBorder}` }
                    : {
                        background: C.card,
                        border: `1px solid ${C.border}`,
                        transition: 'background 0.4s',
                      }
                }
              >
                <p
                  className="text-xs font-semibold"
                  style={{
                    color: taskTitle === tt.title ? C.gold : C.espresso,
                    fontFamily: SANS,
                    transition: 'color 0.4s',
                  }}
                >
                  {tt.title}
                </p>
                <p className="text-[10px] mt-0.5" style={{ color: C.sienna, fontFamily: SANS }}>
                  {tt.desc}
                </p>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label
            className="text-[10px] font-semibold tracking-[0.2em] uppercase block mb-1.5"
            style={{ color: C.sienna, fontFamily: SANS }}
          >
            Task Title
          </label>
          <input
            type="text"
            value={taskTitle}
            onChange={e => setTaskTitle(e.target.value)}
            placeholder="e.g. Inspect rooftop plumbing"
            className="w-full px-4 py-3 rounded-xl text-sm outline-none"
            style={{
              background: C.card,
              border: `1px solid ${C.border}`,
              color: C.espresso,
              fontFamily: SANS,
              transition: 'background 0.4s, border-color 0.4s',
            }}
          />
        </div>

        <div>
          <label
            className="text-[10px] font-semibold tracking-[0.2em] uppercase block mb-1.5"
            style={{ color: C.sienna, fontFamily: SANS }}
          >
            Description
          </label>
          <textarea
            rows={2}
            value={taskDesc}
            onChange={e => setTaskDesc(e.target.value)}
            placeholder="Describe what needs to be done…"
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

        <div className="flex gap-3">
          <div className="flex-1">
            <label
              className="text-[10px] font-semibold tracking-[0.2em] uppercase block mb-1.5"
              style={{ color: C.sienna, fontFamily: SANS }}
            >
              Due Date
            </label>
            <input
              type="date"
              value={taskDue}
              onChange={e => setTaskDue(e.target.value)}
              className="w-full px-3 py-3 rounded-xl text-sm outline-none"
              style={{
                background: C.card,
                border: `1px solid ${C.border}`,
                color: C.espresso,
                fontFamily: SANS,
                transition: 'background 0.4s, border-color 0.4s',
              }}
            />
          </div>
          <div className="flex-1">
            <label
              className="text-[10px] font-semibold tracking-[0.2em] uppercase block mb-1.5"
              style={{ color: C.sienna, fontFamily: SANS }}
            >
              Priority
            </label>
            <div className="flex gap-1.5">
              {PRIORITIES.map(p => (
                <button
                  key={p.id}
                  onClick={() => setTaskPriority(p.label)}
                  className="flex-1 py-2.5 rounded-xl text-[10px] font-bold"
                  style={
                    taskPriority === p.label
                      ? {
                          background: p.bg,
                          color: p.color,
                          border: `1px solid ${p.border}`,
                          fontFamily: SANS,
                        }
                      : {
                          background: C.card,
                          color: C.sienna,
                          border: `1px solid ${C.border}`,
                          fontFamily: SANS,
                          transition: 'background 0.4s',
                        }
                  }
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {taskAssigned ? (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 px-4 py-3.5 rounded-xl"
            style={{ background: C.emeraldBg, border: `1px solid ${C.emeraldBorder}` }}
          >
            <CheckCircle2 size={16} style={{ color: C.emeraldText, flexShrink: 0 }} />
            <p className="text-sm font-semibold" style={{ color: C.emeraldText, fontFamily: SANS }}>
              <span>Task assigned to </span>
              <span>{member.name}</span>
            </p>
          </motion.div>
        ) : (
          <GoldBtn
            onClick={() => {
              if (taskTitle.trim()) setTaskAssigned(true);
            }}
            disabled={!taskTitle.trim()}
            className="w-full py-4 flex items-center justify-center gap-2"
            style={{ opacity: taskTitle.trim() ? 1 : 0.5 }}
          >
            <Calendar size={15} />
            <span>Assign Task</span>
          </GoldBtn>
        )}
      </div>
    </BottomSheet>
  );
};
AssignTaskModal.displayName = 'AssignTaskModal';
