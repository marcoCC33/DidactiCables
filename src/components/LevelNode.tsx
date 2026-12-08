import React from 'react';
import { BatteryCharging, Check, Lock, Split, Star, Zap } from 'lucide-react';
import { Level, Unit } from '../types/circuit';
import { Mascota } from './Mascota';

export type NodeVisualState = 'current' | 'done' | 'locked';

interface LevelNodeProps {
  level: Level;
  accentColor: Unit['accentColor'];
  state: NodeVisualState;
  stars: 0 | 1 | 2 | 3;
  isFirstVisit: boolean;
  hasInProgress?: boolean;
  showMascot?: boolean;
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
    badge: 'bg-emerald-700 text-white border-white',
  },
  blue: {
    current: 'bg-sky-500 hover:bg-sky-600 border-sky-700 text-white',
    ring: 'border-sky-400',
    bubbleText: 'text-sky-700',
    bubbleBorder: 'border-sky-200',
    badge: 'bg-sky-700 text-white border-white',
  },
  purple: {
    current: 'bg-violet-500 hover:bg-violet-600 border-violet-700 text-white',
    ring: 'border-violet-400',
    bubbleText: 'text-violet-700',
    bubbleBorder: 'border-violet-200',
    badge: 'bg-violet-700 text-white border-white',
  },
} as const;

/** Ícono eléctrico temático por nivel para entender el mapa de un vistazo */
const LevelTopicIcon: React.FC<{ levelId: number; className?: string }> = ({
  levelId,
  className = 'w-7 h-7',
}) => {
  switch (levelId) {
    case 1:
      // Voltaje, corriente y resistencia → Batería
      return <BatteryCharging className={className} strokeWidth={2.3} />;
    case 2:
      // Ley de Ohm y potencia → Resistor ANSI/IEEE en zigzag
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M3 16h4.5l2.5-6 4 12 4-12 4 12 2.5-6H29"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 3:
      // Serie y paralelo → Dos ramas en paralelo
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M4 16h5m14 0h5M9 16V9h14v7M9 16v7h14v-7"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="9" cy="16" r="2" fill="currentColor" />
          <circle cx="23" cy="16" r="2" fill="currentColor" />
        </svg>
      );
    case 4:
      // Divisores de voltaje y corriente → Bifurcación / divisor
      return <Split className={className} strokeWidth={2.3} />;
    case 5:
      // Leyes de Kirchhoff → Nodo con corrientes entrantes y salientes
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M5 10l11 6-11 6M27 10l-11 6 11 6"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="16" cy="16" r="3.5" fill="currentColor" />
        </svg>
      );
    case 6:
    default:
      // Introducción a nodos y mallas → Circuito de dos mallas
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect
            x="5"
            y="8"
            width="22"
            height="16"
            rx="2.5"
            stroke="currentColor"
            strokeWidth="2.4"
          />
          <line x1="16" y1="8" x2="16" y2="24" stroke="currentColor" strokeWidth="2.4" />
          <circle cx="16" cy="8" r="2" fill="currentColor" />
          <circle cx="16" cy="24" r="2" fill="currentColor" />
        </svg>
      );
  }
};

export const LevelNode: React.FC<LevelNodeProps> = ({
  level,
  accentColor,
  state,
  stars,
  isFirstVisit,
  hasInProgress = false,
  showMascot = false,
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
      {/* Fixed-height top slot (36px) so cable coordinates stay exact:
          holds either the floating EMPEZAR bubble or the military-insignia star crest */}
      <div className="h-9 flex items-end justify-center mb-1">
        {state === 'current' && (
          <div className="relative z-20 -translate-y-2.5">
            <div className="animate-float-bubble">
              <div
                className={`relative inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white border-2 ${palette.bubbleBorder} shadow-xs font-display text-xs font-black uppercase tracking-wide ${palette.bubbleText}`}
              >
                {!hasInProgress && isFirstVisit && (
                  <Zap className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
                )}
                <span>
                  {hasInProgress
                    ? 'CONTINUAR'
                    : isFirstVisit
                      ? '¡Empieza aquí!'
                      : 'EMPEZAR'}
                </span>
                <span
                  aria-hidden="true"
                  className={`absolute left-1/2 -bottom-[7px] -translate-x-1/2 w-3 h-3 rotate-45 bg-white border-r-2 border-b-2 ${palette.bubbleBorder}`}
                />
              </div>
            </div>
          </div>
        )}

        {state === 'done' && (
          <div
            className="inline-flex items-end gap-1 px-2.5 py-1 rounded-full bg-amber-50 border border-amber-300/90 shadow-2xs"
            aria-label={`${stars} de 3 estrellas`}
          >
            {[1, 2, 3].map((n) => {
              const isCenter = n === 2;
              const filled = n <= stars;
              return (
                <Star
                  key={n}
                  className={`${
                    isCenter ? 'w-4 h-4 -translate-y-0.5' : 'w-3.5 h-3.5'
                  } ${
                    filled
                      ? 'text-amber-500 fill-amber-400'
                      : 'text-stone-300 fill-stone-200'
                  }`}
                />
              );
            })}
          </div>
        )}
      </div>

      {/* Circular 72px node */}
      <div className="relative flex items-center justify-center">
        {showMascot && (
          <div
            aria-hidden="true"
            className={`pointer-events-none select-none absolute top-1/2 -translate-y-1/2 z-0 ${
              offsetX <= 0
                ? 'left-[calc(100%+18px)] sm:left-[calc(100%+28px)]'
                : 'right-[calc(100%+24px)] sm:right-[calc(100%+36px)]'
            }`}
          >
            <Mascota pose="bienvenida" size="md" eager />
          </div>
        )}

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
          className={`relative z-10 w-[72px] h-[72px] rounded-full flex items-center justify-center transition-transform duration-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300 cursor-pointer ${
            state === 'current'
              ? `${palette.current} border-b-[6px] active:border-b-0 active:translate-y-1.5`
              : state === 'done'
                ? 'bg-amber-400 hover:bg-amber-500 border-b-[6px] border-amber-600 text-white active:border-b-0 active:translate-y-1.5'
                : 'bg-slate-200 hover:bg-slate-300/80 border-b-[6px] border-slate-300 text-slate-400 active:border-b-2 active:translate-y-1'
          } ${isSelected ? 'ring-4 ring-slate-900/15' : ''}`}
        >
          <LevelTopicIcon levelId={level.id} className="w-8 h-8" />

          {/* Small level number badge in top-left corner */}
          <span
            aria-hidden="true"
            className={`absolute -top-1 -left-1 w-6 h-6 rounded-full border-2 font-display text-[11px] font-black flex items-center justify-center tabular-nums ${
              state === 'current'
                ? palette.badge
                : state === 'done'
                  ? 'bg-amber-600 text-white border-white'
                  : 'bg-slate-400 text-white border-stone-50'
            }`}
          >
            {level.id}
          </span>

          {/* Small status badge in top-right corner for done / locked */}
          {state === 'done' && (
            <span
              aria-hidden="true"
              className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-emerald-500 border-2 border-white text-white flex items-center justify-center"
            >
              <Check className="w-3.5 h-3.5" strokeWidth={3.2} />
            </span>
          )}
          {state === 'locked' && (
            <span
              aria-hidden="true"
              className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-slate-500 border-2 border-stone-50 text-white flex items-center justify-center"
            >
              <Lock className="w-3 h-3" strokeWidth={2.6} />
            </span>
          )}
        </button>
      </div>
    </div>
  );
};
