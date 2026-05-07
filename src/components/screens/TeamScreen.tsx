import { motion } from 'framer-motion';
import { Activity, CheckCircle2, ChevronRight, Plus, Search, Star } from 'lucide-react';
import { useAppContext } from '../../contexts/AppContext';
import { useStyleHelpers } from '../../lib/styleHelpers';
import { goldGrad, SERIF, SANS, NUM } from '../../lib/tokens';
import { Badge } from '../ui/SharedPrimitives';
import { useTeam, type TeamMember } from '../../api/team';
import { fadeIn, fadeUp } from '../../lib/animations';

interface TeamScreenProps {
  searchQuery: string;
  setSearchQuery: (s: string) => void;
  activeDept: string;
  setActiveDept: (d: string) => void;
  setSelectedTeamMember: (m: TeamMember | null) => void;
}

const DEPARTMENTS = ['All', 'Facilities', 'Management', 'Security', 'Hospitality', 'Finance'];

export const TeamScreen = ({
  searchQuery,
  setSearchQuery,
  activeDept,
  setActiveDept,
  setSelectedTeamMember,
}: TeamScreenProps) => {
  const { C, openModal } = useAppContext();
  const { cardStyle, teamStatusStyle } = useStyleHelpers();
  const { data: TEAM_MEMBERS = [], isLoading, error } = useTeam();
  const filtered = TEAM_MEMBERS.filter(
    m =>
      (activeDept === 'All' || m.department === activeDept) &&
      (m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.role.toLowerCase().includes(searchQuery.toLowerCase()))
  );
  const onDuty = TEAM_MEMBERS.filter(m => m.status === 'On Duty').length;
  if (isLoading)
    return (
      <div className="px-5 pt-10 text-sm" style={{ color: C.sienna, fontFamily: SANS }}>
        Loading team…
      </div>
    );
  if (error)
    return (
      <div className="px-5 pt-10 text-sm" style={{ color: C.roseText, fontFamily: SANS }}>
        Could not load team.
      </div>
    );
  return (
    <motion.div
      key="team"
      variants={fadeIn}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="pb-28"
    >
      <div className="px-5 pt-6 pb-4">
        <div className="flex items-start justify-between">
          <div>
            <h2
              className="text-[26px] font-bold mb-0.5"
              style={{
                fontFamily: SERIF,
                color: C.espresso,
                letterSpacing: '-0.01em',
                transition: 'color 0.4s',
              }}
            >
              Team
            </h2>
            <p className="text-xs" style={{ color: C.sienna, fontFamily: SANS }}>
              <span className="font-semibold" style={{ color: C.emeraldText }}>
                {onDuty} on duty
              </span>
              <span> of </span>
              <span style={{ fontFamily: NUM }}>{TEAM_MEMBERS.length}</span>
              <span> total staff</span>
            </p>
          </div>
          <motion.button
            aria-label="Add team member"
            onClick={() => openModal('add-team')}
            whileTap={{ scale: 0.9 }}
            className="p-2.5 rounded-xl mt-1"
            style={{ background: goldGrad, color: '#FAF7F2' }}
          >
            <Plus size={16} />
          </motion.button>
        </div>
        <div
          className="flex items-center gap-2 px-3.5 py-3 rounded-xl mt-4"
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
            placeholder="Search team members…"
            className="flex-1 text-sm bg-transparent outline-none"
            style={{ color: C.espresso, fontFamily: SANS }}
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1 mt-3">
          {DEPARTMENTS.map(dept => (
            <button
              key={dept}
              onClick={() => setActiveDept(dept)}
              className="flex-shrink-0 px-3.5 py-1.5 rounded-full text-[11px] font-semibold"
              style={
                activeDept === dept
                  ? { background: goldGrad, color: '#FAF7F2', fontFamily: SANS }
                  : {
                      background: C.card,
                      color: C.umber,
                      border: `1px solid ${C.border}`,
                      fontFamily: SANS,
                      transition: 'background 0.4s',
                    }
              }
            >
              {dept}
            </button>
          ))}
        </div>
      </div>
      <div className="px-5 space-y-3">
        {filtered.map((member, i) => {
          const ss = teamStatusStyle(member.status);
          return (
            <motion.button
              key={member.id}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              onClick={() => {
                setSelectedTeamMember(member);
                openModal('team-detail');
              }}
              className="w-full text-left rounded-2xl p-4"
              style={cardStyle}
              whileTap={{ scale: 0.99 }}
            >
              <div className="flex items-center gap-3.5">
                <div className="relative flex-shrink-0">
                  <div
                    className="w-12 h-12 rounded-2xl overflow-hidden"
                    style={{ border: `1.5px solid ${C.border}` }}
                  >
                    <img
                      src={member.avatar}
                      alt={`${member.name} avatar`}
                      className="w-full h-full"
                    />
                  </div>
                  <div
                    className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2"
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
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p
                        className="font-semibold text-sm"
                        style={{
                          color: C.espresso,
                          fontFamily: SERIF,
                          transition: 'color 0.4s',
                        }}
                      >
                        {member.name}
                      </p>
                      <p className="text-[11px]" style={{ color: C.sienna, fontFamily: SANS }}>
                        {member.role}
                      </p>
                    </div>
                    <Badge bg={ss.bg} color={ss.color} border={ss.border}>
                      {member.status}
                    </Badge>
                  </div>
                  <div
                    className="flex items-center gap-3 mt-2.5 pt-2"
                    style={{ borderTop: `1px solid ${C.borderLight}` }}
                  >
                    <div className="flex items-center gap-1">
                      <Star size={10} style={{ color: C.gold }} />
                      <span
                        className="text-sm font-bold"
                        style={{ color: C.gold, fontFamily: NUM }}
                      >
                        {member.rating}
                      </span>
                    </div>
                    <div className="w-px h-3" style={{ background: C.border }} />
                    <div className="flex items-center gap-1">
                      <Activity size={10} style={{ color: C.sienna }} />
                      <span className="text-[10px]" style={{ color: C.sienna, fontFamily: SANS }}>
                        <span className="font-semibold" style={{ color: C.espresso }}>
                          {member.assignedTasks}
                        </span>
                        <span> active</span>
                      </span>
                    </div>
                    <div className="w-px h-3" style={{ background: C.border }} />
                    <div className="flex items-center gap-1">
                      <CheckCircle2 size={10} style={{ color: C.emeraldText }} />
                      <span className="text-[10px]" style={{ color: C.sienna, fontFamily: SANS }}>
                        <span className="font-semibold" style={{ color: C.emeraldText }}>
                          {member.completedTasks}
                        </span>
                        <span> done</span>
                      </span>
                    </div>
                  </div>
                </div>
                <ChevronRight size={13} style={{ color: C.sienna, opacity: 0.4, flexShrink: 0 }} />
              </div>
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
};
TeamScreen.displayName = 'TeamScreen';
