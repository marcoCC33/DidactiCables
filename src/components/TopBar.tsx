import React from 'react';
import { Flame, GraduationCap, Star, Zap } from 'lucide-react';
import { ALL_LEVELS } from '../data/curriculum';
import { UserProgress } from '../types/circuit';

interface TopBarProps {
  progress: UserProgress;
  onGoHome: () => void;
  onOpenTeacherMode: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  progress,
  onGoHome,
  onOpenTeacherMode,
}) => {
  const completedCount = ALL_LEVELS.filter(
    (lvl) => progress.completedLevels[lvl.id]?.completed
  ).length;

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-stone-200/90 h-[52px] sm:h-[56px]">
      <div className="max-w-[1160px] mx-auto px-3 sm:px-6 h-full flex items-center justify-between gap-2 sm:gap-6">
        <button
          type="button"
          onClick={onGoHome}
          className="flex items-center gap-2 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-xl py-1 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span className="w-8 h-8 rounded-xl bg-emerald-500 border-b-2 border-emerald-700 text-white flex items-center justify-center group-hover:bg-emerald-600 transition-colors">
            <Zap className="w-4 h-4 fill-current" strokeWidth={2.4} />
          </span>
          <span className="font-display text-base sm:text-lg font-black tracking-tight text-slate-900">
            DidactiCables
          </span>
        </button>

        <div className="flex items-center gap-1 sm:gap-2">
          <div
            className="inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-1 rounded-full bg-stone-100/90 border border-stone-200/80 whitespace-nowrap shrink-0"
            title="Racha de aciertos consecutivos"
          >
            <Flame
              className={`w-3.5 h-3.5 ${
                progress.currentStreak > 0
                  ? 'text-orange-500 fill-orange-500'
                  : 'text-slate-400'
              }`}
            />
            <span className="font-display text-xs sm:text-sm font-extrabold text-slate-700 tabular-nums">
              {progress.currentStreak}
            </span>
          </div>

          <div
            className="inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-1 rounded-full bg-stone-100/90 border border-stone-200/80 whitespace-nowrap shrink-0"
            title="Niveles completados"
          >
            <Star className="w-3.5 h-3.5 text-emerald-600 fill-emerald-500" />
            <span className="font-display text-xs sm:text-sm font-extrabold text-slate-700 tabular-nums">
              {completedCount}/{ALL_LEVELS.length}
            </span>
          </div>

          <button
            type="button"
            onClick={onOpenTeacherMode}
            aria-label={
              progress.teacherUnlockAll
                ? 'Modo Docente (Evaluación activa)'
                : 'Modo Docente'
            }
            title={
              progress.teacherUnlockAll
                ? 'Modo Docente · Evaluación activa'
                : 'Modo Docente'
            }
            className={`ml-0.5 sm:ml-1 inline-flex items-center justify-center gap-1.5 min-w-[38px] sm:min-w-[40px] h-9 px-2.5 sm:px-3 rounded-xl font-display text-xs sm:text-sm font-extrabold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 cursor-pointer ${
              progress.teacherUnlockAll
                ? 'bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-emerald-800'
                : 'text-slate-600 hover:text-slate-900 hover:bg-stone-100'
            }`}
          >
            <GraduationCap
              className={`w-4 h-4 ${
                progress.teacherUnlockAll ? 'text-emerald-600' : 'text-slate-500'
              }`}
            />
            <span className="hidden md:inline">Modo Docente</span>
          </button>
        </div>
      </div>
    </header>
  );
};
