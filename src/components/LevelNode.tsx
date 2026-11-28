import React from 'react';
import { Check, Lock, Star, Zap } from 'lucide-react';
import { Level, Unit } from '../types/circuit';

export type NodeVisualState = 'current' | 'done' | 'locked';

interface LevelNodeProps {
  level: Level;
  accentColor: Unit['accentColor'];
  state: NodeVisualState;
  stars: 0 | 1 | 2 | 3;
  isFirstVisit: boolean;
  isSelected: boolean;
  offsetX: number;
  nodeRef?: React.RefObject<HTMLDivElement | null>;
  onSelect: () => void;
}

const NODE_COLORS = {
  green: {
    current: 'bg-emerald-500 hover:bg-emerald-600 border-emerald-700 text-white',
    ring: 'border-emerald-400',
    bubbleText: 'text-emerald-700',
    bubbleBorder: 'border-emerald-200',
  },
  blue: {
    current: 'bg-sky-500 hover:bg-sky-600 border-sky-700 text-white',
    ring: 'border-sky-400',
    bubbleText: 'text-sky-700',
    bubbleBorder: 'border-sky-200',
  },
  purple: {
    current: 'bg-violet-500 hover:bg-violet-600 border-violet-700 text-white',
    ring: 'border-violet-400',
    bubbleText: 'text-violet-700',
    bubbleBorder: 'border-violet-200',
  },
} as const;

export const LevelNode: React.FC<LevelNodeProps> = ({
  level,
  accentColor,
  state,
  stars,
  isFirstVisit,
  isSelected,
  offsetX,
  nodeRef,
  onSelect,
}) => {
  const palette = NODE_COLORS[accentColor];
  const statusLabel =
    state === 'done'
      ? 'completado'
      : state === 'current'
        ? 'disponible'
        : 'bloqueado';

  return (
    <div
      ref={nodeRef}
      className="relative flex flex-col items-center"
      style={{ transform: `translateX(${offsetX}px)` }}
    >
      {/* Floating callout bubble on the active node */}
      {state === 'current' && (
        <div className="mb-3 animate-float-bubble">
          <div
            className={`relative inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white border-2 ${palette.bubbleBorder} shadow-xs font-display text-xs font-black uppercase tracking-wide ${palette.bubbleText}`}
          >
            {isFirstVisit && (
              <Zap className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
            )}
            <span>{isFirstVisit ? '¡Empieza aquí!' : 'EMPEZAR'}</span>
            <span
              aria-hidden="true"
              className={`absolute left-1/2 -bottom-[7px] -translate-x-1/2 w-3 h-3 rotate-45 bg-white border-r-2 border-b-2 ${palette.bubbleBorder}`}
            />
          </div>
        </div>
      )}

      {/* Circular 72px node */}
      <div className="relative flex items-center justify-center">
        {state === 'current' && (
          <span
            aria-hidden="true"
            className={`absolute inset-[-8px] rounded-full border-4 pointer-events-none animate-node-ring ${palette.ring}`}
          />
        )}

        <button
          type="button"
          onClick={onSelect}
          aria-disabled={state === 'locked' ? 'true' : undefined}
          aria-expanded={isSelected}
          aria-label={`Nivel ${level.id}: ${level.title}, ${statusLabel}`}
          className={`relative z-10 w-[72px] h-[72px] rounded-full flex items-center justify-center font-mono text-2xl font-bold transition-transform duration-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300 cursor-pointer ${
            state === 'current'
              ? `${palette.current} border-b-[6px] active:border-b-0 active:translate-y-1.5`
              : state === 'done'
                ? 'bg-amber-400 hover:bg-amber-500 border-b-[6px] border-amber-600 text-white active:border-b-0 active:translate-y-1.5'
                : 'bg-slate-200 hover:bg-slate-300/80 border-b-[6px] border-slate-300 text-slate-400 active:border-b-2 active:translate-y-1'
          } ${isSelected ? 'ring-4 ring-slate-900/15' : ''}`}
        >
          {state === 'done' ? (
            <Check className="w-8 h-8" strokeWidth={3.2} />
          ) : state === 'locked' ? (
            <Lock className="w-6 h-6" strokeWidth={2.5} />
          ) : (
            <span>{level.id}</span>
          )}
        </button>
      </div>

      {/* 1–3 Stars for completed levels */}
      {state === 'done' && (
        <div
          className="mt-2 flex items-center gap-0.5"
          aria-label={`${stars} de 3 estrellas`}
        >
          {[1, 2, 3].map((n) => (
            <Star
              key={n}
              className={`w-4 h-4 ${
                n <= stars
                  ? 'text-amber-400 fill-amber-400'
                  : 'text-stone-300 fill-stone-200'
              }`}
            />
          ))}
        </div>
      )}

      {/* Level title below node */}
      <span
        className={`mt-1.5 max-w-[168px] text-center font-display text-xs sm:text-[13px] font-extrabold leading-tight ${
          state === 'locked' ? 'text-slate-400' : 'text-slate-800'
        }`}
      >
        {level.id}. {level.title}
      </span>
    </div>
  );
};
