import React from 'react';

export type BadgeTone = 'green' | 'blue' | 'purple' | 'amber' | 'neutral';

export interface BadgeProps {
  tone?: BadgeTone;
  className?: string;
  children: React.ReactNode;
}

const TONE_CLASSES: Record<BadgeTone, string> = {
  green: 'bg-[#EEF4E8] border-[#DAE7CC] text-[#2B6C00]',
  blue: 'bg-[#D2ECFF]/60 border-[#1CB0F6]/50 text-[#006599]',
  purple: 'bg-violet-50 border-violet-200 text-violet-700',
  amber: 'bg-amber-50 border-amber-200 text-amber-800',
  neutral: 'bg-stone-100 border-stone-200 text-slate-700',
};

export const Badge: React.FC<BadgeProps> = ({
  tone = 'neutral',
  className = '',
  children,
}) => {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border font-display text-[11px] font-extrabold whitespace-nowrap shrink-0 ${TONE_CLASSES[tone]} ${className}`.trim()}
    >
      {children}
    </span>
  );
};
