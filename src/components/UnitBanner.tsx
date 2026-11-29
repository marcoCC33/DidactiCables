import React from 'react';
import { BookOpen, FastForward, Trophy } from 'lucide-react';
import { Unit } from '../types/circuit';

interface UnitBannerProps {
  unit: Unit;
  completedCount: number;
  isPerfect: boolean;
  canSkipUnit: boolean;
  onOpenUnitSummary: (unit: Unit) => void;
  onRequestSkipUnit: (unit: Unit) => void;
}

const BANNER_THEME = {
  green: {
    bg: 'bg-emerald-600 border-emerald-700',
    buttonBg: 'bg-emerald-700/60 hover:bg-emerald-700 text-white border-emerald-400/40',
  },
  blue: {
    bg: 'bg-sky-600 border-sky-700',
    buttonBg: 'bg-sky-700/60 hover:bg-sky-700 text-white border-sky-300/40',
  },
  purple: {
    bg: 'bg-violet-600 border-violet-700',
    buttonBg: 'bg-violet-700/60 hover:bg-violet-700 text-white border-violet-300/40',
  },
  gold: {
    bg: 'bg-amber-500 border-amber-600',
    buttonBg: 'bg-amber-600/60 hover:bg-amber-600 text-white border-amber-200/50',
  },
} as const;

export const UnitBanner: React.FC<UnitBannerProps> = ({
  unit,
  completedCount,
  isPerfect,
  canSkipUnit,
  onOpenUnitSummary,
  onRequestSkipUnit,
}) => {
  const theme = isPerfect ? BANNER_THEME.gold : BANNER_THEME[unit.accentColor];
  const progressPercent =
    unit.levels.length > 0
      ? Math.round((completedCount / unit.levels.length) * 100)
      : 0;

  return (
    <div
      className={`sticky top-[56px] sm:top-[64px] z-20 rounded-2xl border-b-4 px-4 sm:px-5 py-3.5 text-white transition-colors ${theme.bg}`}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2.5 text-[11px] font-display font-extrabold uppercase tracking-wider text-white/90">
            <span>Unidad {unit.id}</span>
            <div
              className="w-20 sm:w-28 h-2 rounded-full bg-black/20 overflow-hidden"
              role="progressbar"
              aria-valuenow={completedCount}
              aria-valuemin={0}
              aria-valuemax={unit.levels.length}
              aria-label={`Avance de Unidad ${unit.id}: ${completedCount} de ${unit.levels.length}`}
            >
              <div
                className="h-full rounded-full bg-white transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <span className="tabular-nums text-white/90">
              {completedCount}/{unit.levels.length}
            </span>
          </div>
          <h2 className="font-display text-lg sm:text-xl font-black leading-tight truncate mt-0.5">
            {unit.title}
          </h2>
          <p className="text-xs text-white/90 truncate mt-0.5 hidden sm:block">
            {unit.levels.map((l) => l.title).join(' · ')}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {isPerfect && (
            <span
              title="Unidad dominada con todas las estrellas"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/25 border border-white/35 text-white font-display text-[11px] font-black uppercase tracking-wide"
            >
              <Trophy className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Dominada</span>
            </span>
          )}

          {canSkipUnit && (
            <button
              type="button"
              onClick={() => onRequestSkipUnit(unit)}
              title={`Saltar a Unidad ${unit.id} mediante examen`}
              className={`inline-flex items-center gap-1.5 h-10 px-3 rounded-xl border font-display text-xs font-extrabold transition-colors cursor-pointer ${theme.buttonBg}`}
            >
              <FastForward className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Saltar</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => onOpenUnitSummary(unit)}
            aria-label={`Ver resumen teórico de la Unidad ${unit.id}: ${unit.title}`}
            title="Resumen de la unidad"
            className={`w-10 h-10 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${theme.buttonBg}`}
          >
            <BookOpen className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
