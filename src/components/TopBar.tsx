import React from 'react';
import { Flame, GraduationCap, Zap } from 'lucide-react';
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
  const completedCount = Object.values(progress.completedLevels).filter(
    (entry) => entry.completed
  ).length;

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b-2 border-[#E5E7EB]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Brand wordmark */}
        <button
          type="button"
          onClick={onGoHome}
          className="flex items-center gap-2.5 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#58CC02] rounded-2xl py-1 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span className="w-9 h-9 rounded-2xl bg-[#58CC02] border-2 border-[#46A302] border-b-[3px] text-white flex items-center justify-center group-hover:bg-[#61DA06] transition-colors">
            <Zap className="w-5 h-5 fill-current" strokeWidth={2.2} />
          </span>
          <span className="font-display text-lg sm:text-xl font-black tracking-tight text-[#171E12]">
            DidactiCables <span className="font-mono text-sm font-bold text-[#2B6C00]">(DC)</span>
          </span>
        </button>

        {/* Zone 2: Clean progress metrics (tabular numerals) */}
        <div className="flex items-center gap-4 sm:gap-6 text-sm font-bold text-[#3F4A36]">
          <div
            className="flex items-center gap-1.5 whitespace-nowrap shrink-0"
            title="Puntos XP acumulados"
          >
            <Zap className="w-4 h-4 text-[#FF9600] fill-[#FF9600]" />
            <span className="font-mono tabular-nums font-bold text-[#8A4F00]">
              {progress.xp}
            </span>
            <span className="text-xs font-display font-extrabold text-[#6F7B64] hidden sm:inline">
              XP
            </span>
          </div>

          <span aria-hidden="true" className="text-[#DAE7CC] hidden sm:inline">
            ·
          </span>

          <div
            className="flex items-center gap-1.5 whitespace-nowrap shrink-0"
            title="Racha de aciertos consecutivos"
          >
            <Flame
              className={`w-4 h-4 ${
                progress.currentStreak > 0
                  ? 'text-[#FF9600] fill-[#FF9600]'
                  : 'text-[#6F7B64]'
              }`}
            />
            <span className="font-mono tabular-nums font-bold text-[#171E12]">
              {progress.currentStreak}
            </span>
            <span className="text-xs font-display font-bold text-[#6F7B64] hidden md:inline">
              racha
            </span>
          </div>

          <span aria-hidden="true" className="text-[#DAE7CC] hidden md:inline">
            ·
          </span>

          <div className="hidden md:flex items-center gap-1.5 whitespace-nowrap shrink-0">
            <span className="font-mono tabular-nums font-bold text-[#2B6C00]">
              {completedCount}/6
            </span>
            <span className="text-xs font-display font-bold text-[#6F7B64]">niveles</span>
          </div>
        </div>

        {/* Zone 3: Discreet Modo Docente action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenTeacherMode}
            className="duo-btn-surface inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm text-[#3F4A36] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1CB0F6] cursor-pointer"
          >
            <GraduationCap className="w-4 h-4 text-[#6F7B64]" />
            <span>Modo Docente</span>
          </button>
        </div>
      </div>
    </header>
  );
};
