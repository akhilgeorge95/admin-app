import { motion } from 'framer-motion';
import { useAppContext } from '../../contexts/AppContext';
import { useStyleHelpers } from '../../lib/styleHelpers';
import { SERIF, SANS, NUM } from '../../lib/tokens';
import { BottomSheet, Divider } from '../ui/SharedPrimitives';
import { useProperty } from '../../api/property';
import { useTenants } from '../../api/tenants';
import { fadeUp } from '../../lib/animations';

interface PropertyBreakdownModalProps {
  open: boolean;
}

export const PropertyBreakdownModal = ({ open }: PropertyBreakdownModalProps) => {
  const { C, isDark, closeModal } = useAppContext();
  const { cardStyle } = useStyleHelpers();
  const { data: PROPERTY_BREAKDOWN = [] } = useProperty({ enabled: open });
  const { data: TENANTS = [] } = useTenants({ enabled: open });
  return (
    <BottomSheet open={open} onClose={closeModal} title="Portfolio Breakdown">
      <div className="p-5 space-y-4">
        <div className="grid grid-cols-2 gap-2.5">
          {[
            {
              id: 'pb-s1',
              label: 'Properties',
              value: `${PROPERTY_BREAKDOWN.length}`,
              color: C.gold,
              bg: C.goldBg,
              border: C.goldBorder,
            },
            {
              id: 'pb-s2',
              label: 'Total Units',
              value: `${PROPERTY_BREAKDOWN.reduce((a, p) => a + p.units, 0)}`,
              color: C.skyText,
              bg: C.skyBg,
              border: C.skyBorder,
            },
            {
              id: 'pb-s3',
              label: 'Occupancy',
              value: '94.8%',
              color: C.emeraldText,
              bg: C.emeraldBg,
              border: C.emeraldBorder,
            },
            {
              id: 'pb-s4',
              label: 'Total Tenants',
              value: `${TENANTS.length}`,
              color: C.violetText,
              bg: C.violetBg,
              border: C.violetBorder,
            },
          ].map(s => (
            <div
              key={s.id}
              className="rounded-2xl p-3.5 border"
              style={{ background: s.bg, borderColor: s.border, transition: 'background 0.4s' }}
            >
              <p
                className="text-xl font-bold leading-none"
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
        <Divider color={C.border} />
        <div className="space-y-3">
          {PROPERTY_BREAKDOWN.map((prop, i) => {
            const occupancyPct = Math.round((prop.occupied / prop.units) * 100);
            return (
              <motion.div
                key={prop.id}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                className="rounded-2xl p-4"
                style={cardStyle}
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p
                      className="text-sm font-semibold"
                      style={{ color: C.espresso, fontFamily: SERIF, transition: 'color 0.4s' }}
                    >
                      {prop.name}
                    </p>
                    <p className="text-xs" style={{ color: C.sienna, fontFamily: SANS }}>
                      {prop.occupied}/{prop.units} occupied
                    </p>
                  </div>
                  <p className="text-sm font-bold" style={{ color: C.gold, fontFamily: NUM }}>
                    {prop.revenue}
                  </p>
                </div>
                <div
                  className="h-1.5 rounded-full overflow-hidden"
                  style={{
                    background: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)',
                  }}
                >
                  <motion.div
                    className="h-full rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${occupancyPct}%` }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    style={{ background: occupancyPct >= 90 ? C.emeraldText : C.amberText }}
                  />
                </div>
                <p
                  className="text-[10px] mt-1.5 text-right"
                  style={{ color: C.sienna, fontFamily: NUM }}
                >
                  {occupancyPct}% occupied
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </BottomSheet>
  );
};
PropertyBreakdownModal.displayName = 'PropertyBreakdownModal';
