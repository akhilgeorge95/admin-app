import type { CSSProperties, ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { cn } from '../../lib/utils';
import { SANS, SERIF, goldGrad } from '../../lib/tokens';
import { useAppContext } from '../../contexts/AppContext';

export interface DividerProps {
  color: string;
}

export const Divider = ({ color }: DividerProps) => (
  <div className="h-px w-full" style={{ background: color, transition: 'background 0.4s' }} />
);
Divider.displayName = 'Divider';

export interface BadgeProps {
  children: ReactNode;
  bg: string;
  color: string;
  border: string;
}

export const Badge = ({ children, bg, color, border }: BadgeProps) => (
  <span
    className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold tracking-wide border"
    style={{ background: bg, color, borderColor: border, fontFamily: SANS }}
  >
    {children}
  </span>
);
Badge.displayName = 'Badge';

export interface GoldBtnProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  style?: CSSProperties;
  disabled?: boolean;
}

export const GoldBtn = ({ children, onClick, className, style, disabled }: GoldBtnProps) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className={cn(
      'px-5 py-3 rounded-xl text-sm font-semibold tracking-wide transition-all active:scale-[0.97]',
      className
    )}
    style={{
      background: goldGrad,
      color: '#FAF7F2',
      fontFamily: SANS,
      letterSpacing: '0.03em',
      ...style,
    }}
  >
    {children}
  </button>
);
GoldBtn.displayName = 'GoldBtn';

export interface BottomSheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

export const BottomSheet = ({ open, onClose, title, children }: BottomSheetProps) => {
  const { C, isDark } = useAppContext();
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-end justify-center max-w-md mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 backdrop-blur-sm"
            style={{ background: C.overlayBg }}
          />
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 300 }}
            className="relative w-full rounded-t-3xl max-h-[92vh] flex flex-col overflow-hidden"
            style={{
              background: C.bg,
              borderTop: `1px solid ${C.border}`,
              boxShadow: isDark ? '0 -8px 40px rgba(0,0,0,0.5)' : '0 -8px 40px rgba(44,36,32,0.12)',
              transition: 'background 0.4s',
            }}
          >
            <div className="flex justify-center pt-3 pb-1 flex-shrink-0">
              <div className="w-10 h-1 rounded-full" style={{ background: C.border }} />
            </div>
            <div
              className="flex items-center justify-between px-6 pt-3 pb-4 flex-shrink-0"
              style={{ borderBottom: `1px solid ${C.borderLight}` }}
            >
              <h2
                className="text-lg font-semibold"
                style={{ fontFamily: SERIF, color: C.espresso, letterSpacing: '-0.01em' }}
              >
                {title}
              </h2>
              <button
                aria-label="Close"
                onClick={onClose}
                className="p-2 rounded-full"
                style={{ background: C.elevated, color: C.umber }}
              >
                <X size={16} />
              </button>
            </div>
            <div className="overflow-y-auto flex-1">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
BottomSheet.displayName = 'BottomSheet';
