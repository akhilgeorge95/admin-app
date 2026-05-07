import type { CSSProperties, ReactNode } from 'react';
import { cn } from '../../lib/utils';
import { SANS, goldGrad } from '../../lib/tokens';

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
