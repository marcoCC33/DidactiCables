import React, { useEffect, useRef, useState } from 'react';
import { Flame, GraduationCap, Star, Zap } from 'lucide-react';
import { ALL_LEVELS } from '../data/curriculum';
import { UserProgress } from '../types/circuit';

interface TopBarProps {
  progress: UserProgress;
  onGoHome: () => void;
  onOpenTeacherMode: () => void;
}

/** Animación suave de conteo para el chip de XP */
function useAnimatedNumber(target: number, durationMs = 450): number {
  const [display, setDisplay] = useState(target);
  const prevRef = useRef(target);

  useEffect(() => {
    const start = prevRef.current;
    if (start === target) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      prevRef.current = target;
      setDisplay(target);
      return;
    }

    let rafId = 0;
    const t0 = performance.now();

    const tick = (now: number) => {
      const elapsed = now - t0;
      const ratio = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - ratio, 3);
      const nextVal = Math.round(start + (target - start) * eased);
      setDisplay(nextVal);
      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        prevRef.current = target;
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target, durationMs]);

  return display;
}

export const TopBar: React.FC<TopBarProps> = ({
  progress,
  onGoHome,
  onOpenTeacherMode,
}) => {
  const completedCount = ALL_LEVELS.filter(
    (lvl) => progress.completedLevels[lvl.id]?.completed
  ).length;
  const animatedXp = useAnimatedNumber(progress.xp);

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-stone-200/90 h-[52px] sm:h-[56px]">
      <div className="max-w-[1160px] mx-auto px-3 sm:px-6 h-full flex items-center justify-between gap-2 sm:gap-6">
        {/* Left: Logo + DidactiCables */}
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

        {/* Center/Right: 3 cohesive stat chips matching TopBar typography */}
        <div className="flex items-center gap-1 sm:gap-2">
          <div
            className="inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-1 rounded-full bg-stone-100/90 border border-stone-200/80 whitespace-nowrap shrink-0"
            title="Puntos XP acumulados"
          >
            <Zap className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
            <span className="font-display text-xs sm:text-sm font-extrabold text-slate-700 tabular-nums">
              {animatedXp}
            </span>
          </div>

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

          {/* Right edge: Modo Docente button (highlighted when Evaluation Mode is active) */}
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
