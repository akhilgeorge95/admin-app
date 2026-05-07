import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, ChevronDown, Send } from 'lucide-react';
import { useAppContext } from '../../contexts/AppContext';
import { useStyleHelpers } from '../../lib/styleHelpers';
import { SERIF, SANS } from '../../lib/tokens';
import { BottomSheet, GoldBtn } from '../ui/SharedPrimitives';
import { useGuidelines } from '../../api/guidelines';
import { getGuidelineIcon } from '../iconMaps/guidelineIcons';

interface TenantGuidelinesModalProps {
  open: boolean;
}

export const TenantGuidelinesModal = ({ open }: TenantGuidelinesModalProps) => {
  const { C, closeModal } = useAppContext();
  const { cardStyle } = useStyleHelpers();
  const { data: TENANT_GUIDELINES = [] } = useGuidelines({ enabled: open });
  const [expandedGuideline, setExpandedGuideline] = useState<string | null>('tg-1');
  return (
    <BottomSheet open={open} onClose={closeModal} title="Tenant Guidelines">
      <div className="p-5 space-y-4">
        {/* Intro */}
        <div
          className="rounded-2xl p-4"
          style={{
            background: C.heroGrad,
            border: `1px solid ${C.goldBorder}`,
            transition: 'background 0.4s',
          }}
        >
          <div className="flex items-center gap-3">
            <div
              className="p-2.5 rounded-xl"
              style={{ background: 'rgba(212,175,106,0.15)', color: C.gold }}
            >
              <BookOpen size={18} />
            </div>
            <div>
              <p
                className="text-sm font-semibold"
                style={{ color: C.espresso, fontFamily: SERIF, transition: 'color 0.4s' }}
              >
                Resident Handbook
              </p>
              <p className="text-[11px]" style={{ color: C.sienna, fontFamily: SANS }}>
                Skyline Heights Group · Updated Oct 2023
              </p>
            </div>
          </div>
          <p
            className="text-xs mt-3 leading-relaxed"
            style={{ color: C.umber, fontFamily: SANS, transition: 'color 0.4s' }}
          >
            These guidelines apply to all residents across our properties. Admins may share
            individual sections with tenants directly.
          </p>
        </div>

        {/* Guideline Sections (Accordion) */}
        <div className="space-y-2.5">
          {TENANT_GUIDELINES.map(section => (
            <div key={section.id} className="rounded-2xl overflow-hidden" style={cardStyle}>
              <button
                onClick={() =>
                  setExpandedGuideline(expandedGuideline === section.id ? null : section.id)
                }
                className="w-full flex items-center justify-between px-4 py-3.5"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl" style={{ background: C.goldBg, color: C.gold }}>
                    {getGuidelineIcon(section.iconKey)}
                  </div>
                  <p
                    className="text-sm font-semibold"
                    style={{ color: C.espresso, fontFamily: SERIF, transition: 'color 0.4s' }}
                  >
                    {section.title}
                  </p>
                </div>
                <motion.div
                  animate={{ rotate: expandedGuideline === section.id ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronDown size={14} style={{ color: C.sienna }} />
                </motion.div>
              </button>
              <AnimatePresence>
                {expandedGuideline === section.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22 }}
                    style={{ overflow: 'hidden', borderTop: `1px solid ${C.borderLight}` }}
                  >
                    <ul className="px-4 py-3 space-y-2.5">
                      {section.items.map(item => (
                        <li key={item.id} className="flex items-start gap-2.5">
                          <div
                            className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0"
                            style={{ background: C.gold }}
                          />
                          <p
                            className="text-xs leading-relaxed"
                            style={{
                              color: C.umber,
                              fontFamily: SANS,
                              transition: 'color 0.4s',
                            }}
                          >
                            {item.text}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* Share Button */}
        <GoldBtn className="w-full py-3.5 flex items-center justify-center gap-2">
          <Send size={14} />
          <span>Share with All Tenants</span>
        </GoldBtn>
      </div>
    </BottomSheet>
  );
};
TenantGuidelinesModal.displayName = 'TenantGuidelinesModal';
