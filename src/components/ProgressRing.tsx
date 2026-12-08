import React from 'react';

interface ProgressRingProps {
  completed: number;
  total: number;
  size?: number;
  strokeWidth?: number;
  compact?: boolean;
}

export const ProgressRing: React.FC<ProgressRingProps> = ({
  completed,
  total,
  size = 124,
  strokeWidth = 10,
  compact = false,
}) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const ratio = total > 0 ? Math.min(1, Math.max(0, completed / total)) : 0;
  const dashOffset = circumference * (1 - ratio);
  const percent = Math.round(ratio * 100);

  return (
    <div
      className="relative inline-flex items-center justify-center select-none"
      style={{ width: size, height: size }}
      role="img"
      aria-label={`Progreso general: ${completed} de ${total} niveles completados (${percent}%)`}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#E7E5E4"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#10B981"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          className="transition-all duration-500 ease-out"
        />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        {compact ? (
          <span className="font-mono text-base font-extrabold text-slate-900 tabular-nums leading-none">
            {percent}%
          </span>
        ) : (
          <>
            <span className="font-mono text-2xl font-bold text-slate-900 tabular-nums leading-none">
              {completed}/{total}
            </span>
            <span className="mt-1 font-display text-xs font-extrabold text-emerald-700 tabular-nums">
              {percent}%
            </span>
          </>
        )}
      </div>
    </div>
  );
};
