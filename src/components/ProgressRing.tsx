import React, { useId } from 'react';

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
  const gradientId = useId();
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const ratio = total > 0 ? Math.min(1, Math.max(0, completed / total)) : 0;
  const dashOffset = circumference * (1 - ratio);
  const percent = Math.round(ratio * 100);
  const isComplete = ratio >= 1;

  return (
    <div
      className="relative inline-flex items-center justify-center select-none"
      style={{ width: size, height: size }}
      role="img"
      aria-label={`Progreso general: ${completed} de ${total} niveles completados (${percent}%)`}
    >
      <svg width={size} height={size} className="-rotate-90">
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#10B981" />
            <stop offset="50%" stopColor="#0EA5E9" />
            <stop offset="100%" stopColor="#8B5CF6" />
          </linearGradient>
        </defs>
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
          stroke={isComplete ? '#F59E0B' : `url(#${gradientId})`}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          className="transition-all duration-500 ease-out"
        />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        {compact ? (
          <span
            className={`font-mono text-base font-extrabold tabular-nums leading-none ${
              isComplete ? 'text-amber-600' : 'text-slate-900'
            }`}
          >
            {percent}%
          </span>
        ) : (
          <>
            <span className="font-mono text-2xl font-bold text-slate-900 tabular-nums leading-none">
              {completed}/{total}
            </span>
            <span
              className={`mt-1 font-display text-xs font-extrabold tabular-nums ${
                isComplete ? 'text-amber-600' : 'text-slate-600'
              }`}
            >
              {percent}%
            </span>
          </>
        )}
      </div>
    </div>
  );
};
