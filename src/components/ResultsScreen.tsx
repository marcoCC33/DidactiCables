import React from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Flame,
  Map,
  RotateCcw,
  Sparkles,
  XCircle,
  Zap,
} from 'lucide-react';
import { motion } from 'motion/react';
import { Level, SessionResult, Unit } from '../types/circuit';

interface ResultsScreenProps {
  unit: Unit;
  level: Level;
  result: SessionResult;
  currentStreak: number;
  hasNextLevel: boolean;
  nextLevelTitle?: string;
  onGoToNextLevel: () => void;
  onRetryLevel: () => void;
  onBackToMap: () => void;
}

export const ResultsScreen: React.FC<ResultsScreenProps> = ({
  unit,
  level,
  result,
  currentStreak,
  hasNextLevel,
  nextLevelTitle,
  onGoToNextLevel,
  onRetryLevel,
  onBackToMap,
}) => {
  const isPerfect = result.correctCount === result.totalQuestions;
  const isStrong = result.scorePercent >= 75;

  return (
    <motion.main
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.25 }}
      className="max-w-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12"
    >
      <section className="duo-card p-6 sm:p-10 text-center space-y-7">
        {/* Completion Emblem */}
        <div className="flex flex-col items-center space-y-3">
          <div
            className={`w-20 h-20 rounded-3xl border-2 border-b-4 flex items-center justify-center ${
              isPerfect
                ? 'bg-[#D7FFB8] border-[#58CC02] text-[#2B6C00]'
                : isStrong
                  ? 'bg-[#D2ECFF] border-[#1CB0F6] text-[#006599]'
                  : 'bg-[#FFF5D6] border-[#FF9600] text-[#8A4F00]'
            }`}
          >
            <Award className="w-10 h-10" strokeWidth={2.2} />
          </div>

          <p className="font-display text-xs font-extrabold text-[#2B6C00]">
            Nivel {level.id} completado · Unidad {unit.id}: {unit.title}
          </p>

          <h1 className="font-display text-2xl sm:text-[32px] font-black text-[#171E12]">
            {isPerfect
              ? '¡Dominio total del nivel!'
              : isStrong
                ? '¡Buen trabajo en el circuito!'
                : 'Nivel completado · Sigue practicando'}
          </h1>

          <p className="text-sm sm:text-base text-[#3F4A36] max-w-md">
            {level.title} quedó guardado en tu progreso local.
          </p>
        </div>

        {/* Score & Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-left">
          <div className="rounded-2xl bg-[#F7F9F5] border-2 border-[#E5E7EB] p-4">
            <span className="font-display text-xs font-bold text-[#6F7B64] block">
              Puntuación
            </span>
            <span className="mt-1 font-mono text-2xl font-bold text-[#171E12] tabular-nums block">
              {result.scorePercent}%
            </span>
          </div>

          <div className="rounded-2xl bg-[#D7FFB8]/70 border-2 border-[#58CC02]/50 p-4">
            <span className="font-display text-xs font-bold text-[#1E5000] flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Aciertos
            </span>
            <span className="mt-1 font-mono text-2xl font-bold text-[#1E5000] tabular-nums block">
              {result.correctCount}/{result.totalQuestions}
            </span>
          </div>

          <div className="rounded-2xl bg-[#FFDFE0]/70 border-2 border-[#FF4B4B]/40 p-4">
            <span className="font-display text-xs font-bold text-[#93000A] flex items-center gap-1">
              <XCircle className="w-3.5 h-3.5" />
              Errores
            </span>
            <span className="mt-1 font-mono text-2xl font-bold text-[#93000A] tabular-nums block">
              {result.errorCount}
            </span>
          </div>

          <div className="rounded-2xl bg-[#FFF5D6]/85 border-2 border-[#FF9600]/45 p-4">
            <span className="font-display text-xs font-bold text-[#8A4F00] flex items-center gap-1">
              <Zap className="w-3.5 h-3.5 fill-[#FF9600] text-[#FF9600]" />
              XP ganados
            </span>
            <span className="mt-1 font-mono text-2xl font-bold text-[#663800] tabular-nums block">
              +{result.xpEarned}
            </span>
          </div>
        </div>

        {/* Extra highlights row */}
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs sm:text-sm text-[#3F4A36] pt-1">
          <span className="inline-flex items-center gap-1.5 font-semibold">
            <Flame className="w-4 h-4 text-[#FF9600] fill-[#FF9600]" />
            Racha actual: <strong className="font-mono text-[#171E12]">{currentStreak}</strong>
          </span>
          <span aria-hidden="true" className="text-[#DAE7CC]">
            ·
          </span>
          <span className="font-semibold">
            A la primera:{' '}
            <strong className="font-mono text-[#171E12]">{result.firstTryCount}/4</strong>
          </span>
        </div>

        {/* Newly Unlocked Level Notification */}
        {result.newlyUnlockedLevelId && nextLevelTitle && (
          <div className="rounded-2xl bg-[#D2ECFF]/60 border-2 border-[#1CB0F6] px-5 py-4 flex items-center justify-center gap-3 text-left">
            <Sparkles className="w-5 h-5 text-[#006599] shrink-0" />
            <div className="text-sm text-[#004B73]">
              <strong>¡Nivel {result.newlyUnlockedLevelId} desbloqueado!</strong> Ya puedes
              continuar con <em>{nextLevelTitle}</em>.
            </div>
          </div>
        )}

        {/* Tactile Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          {hasNextLevel && (
            <button
              type="button"
              onClick={onGoToNextLevel}
              className="duo-btn-green w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm sm:text-base cursor-pointer"
            >
              <span>Siguiente Nivel</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}

          <button
            type="button"
            onClick={onRetryLevel}
            className="duo-btn-surface w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base text-[#171E12] cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Repasar nivel</span>
          </button>

          <button
            type="button"
            onClick={onBackToMap}
            className="duo-btn-surface w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base text-[#3F4A36] cursor-pointer"
          >
            <Map className="w-4 h-4" />
            <span>Volver al Mapa</span>
          </button>
        </div>
      </section>
    </motion.main>
  );
};
