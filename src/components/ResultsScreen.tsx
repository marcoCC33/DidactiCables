import React from 'react';
import {
  ArrowRight,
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
import { Mascota, MascotaPose } from './Mascota';

interface ResultsScreenProps {
  unit: Unit;
  level: Level;
  result: SessionResult;
  currentStreak: number;
  isFirstCompletion?: boolean;
  hasNextLevel: boolean;
  nextLevelTitle?: string;
  onGoToNextLevel: () => void;
  onRetryLevel: () => void;
  onBackToMap: () => void;
}

const CONFETTI_PIECES = [
  { x: -140, y: -90, color: '#10B981', rotate: -35, delay: 0 },
  { x: -95, y: -120, color: '#F59E0B', rotate: 40, delay: 0.04 },
  { x: -45, y: -105, color: '#0EA5E9', rotate: -20, delay: 0.08 },
  { x: 10, y: -130, color: '#8B5CF6', rotate: 55, delay: 0.02 },
  { x: 65, y: -110, color: '#10B981', rotate: -50, delay: 0.06 },
  { x: 115, y: -95, color: '#F59E0B', rotate: 30, delay: 0.05 },
  { x: 150, y: -70, color: '#0EA5E9', rotate: -25, delay: 0.09 },
  { x: -120, y: -45, color: '#8B5CF6', rotate: 25, delay: 0.07 },
];

export const ResultsScreen: React.FC<ResultsScreenProps> = ({
  unit,
  level,
  result,
  currentStreak,
  isFirstCompletion = false,
  hasNextLevel,
  nextLevelTitle,
  onGoToNextLevel,
  onRetryLevel,
  onBackToMap,
}) => {
  const passed = result.passed;
  const isPerfect = result.correctCount === result.totalQuestions;
  const requiredCorrect = Math.ceil(result.totalQuestions * 0.75);

  const mascotPose: MascotaPose = !passed
    ? 'triste'
    : isPerfect
      ? 'celebracion'
      : 'animo';

  return (
    <motion.main
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.25 }}
      className="max-w-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12"
    >
      <section className="relative overflow-hidden duo-card p-6 sm:p-10 text-center space-y-7">
        {/* Brief celebration confetti burst (only when level is passed) */}
        {passed && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-14 left-1/2 -translate-x-1/2"
          >
            {CONFETTI_PIECES.map((piece, idx) => (
              <motion.span
                key={idx}
                initial={{ x: 0, y: 0, opacity: 1, scale: 0.6, rotate: 0 }}
                animate={{
                  x: piece.x,
                  y: piece.y + 70,
                  opacity: 0,
                  scale: 1,
                  rotate: piece.rotate,
                }}
                transition={{ duration: 1.15, delay: piece.delay, ease: 'easeOut' }}
                className="absolute w-2.5 h-2.5 rounded-sm"
                style={{ backgroundColor: piece.color }}
              />
            ))}
          </div>
        )}

        {/* Completion / Retry Mascot */}
        <div className="flex flex-col items-center space-y-3">
          <Mascota pose={mascotPose} size="lg" />

          <p
            className={`font-display text-xs font-extrabold ${
              passed ? 'text-emerald-700' : 'text-amber-700'
            }`}
          >
            {passed
              ? `Nivel ${level.id} completado · Unidad ${unit.id}: ${unit.title}`
              : `Nivel ${level.id} sin aprobar · Unidad ${unit.id}: ${unit.title}`}
          </p>

          <h1 className="font-display text-2xl sm:text-[32px] font-black text-slate-900">
            {!passed
              ? '¡Inténtalo otra vez!'
              : isPerfect
                ? '¡Dominio total del nivel!'
                : '¡Buen trabajo en el circuito!'}
          </h1>

          {!passed && (
            <p className="text-sm sm:text-base text-slate-600 max-w-md">
              Necesitas al menos {requiredCorrect} de {result.totalQuestions} aciertos (75%) para
              aprobar este nivel y avanzar al siguiente.
            </p>
          )}
        </div>

        {/* Score & Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-left">
          <div className="rounded-2xl bg-stone-50 border border-stone-200 p-4">
            <span className="font-display text-xs font-bold text-slate-500 block">
              Puntuación
            </span>
            <span className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums block">
              {result.scorePercent}%
            </span>
          </div>

          <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4">
            <span className="font-display text-xs font-bold text-emerald-800 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Aciertos
            </span>
            <span className="mt-1 font-mono text-2xl font-bold text-emerald-900 tabular-nums block">
              {result.correctCount}/{result.totalQuestions}
            </span>
          </div>

          <div className="rounded-2xl bg-red-50 border border-red-200 p-4">
            <span className="font-display text-xs font-bold text-red-800 flex items-center gap-1">
              <XCircle className="w-3.5 h-3.5" />
              Errores
            </span>
            <span className="mt-1 font-mono text-2xl font-bold text-red-900 tabular-nums block">
              {result.errorCount}
            </span>
          </div>

          <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4">
            <span className="font-display text-xs font-bold text-amber-800 flex items-center gap-1">
              <Zap className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
              XP ganados
            </span>
            <span className="mt-1 font-mono text-2xl font-bold text-amber-900 tabular-nums block">
              +{result.xpEarned}
            </span>
          </div>
        </div>

        {/* Extra highlights row */}
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-600 pt-1">
          <span className="inline-flex items-center gap-1.5 font-semibold">
            <Flame className="w-4 h-4 text-orange-500 fill-orange-500" />
            Racha actual: <strong className="font-mono text-slate-900">{currentStreak}</strong>
          </span>
          <span aria-hidden="true" className="text-stone-300">
            ·
          </span>
          <span className="font-semibold">
            A la primera:{' '}
            <strong className="font-mono text-slate-900">{result.firstTryCount}/4</strong>
          </span>
        </div>

        {/* Newly Unlocked Level Notification with subtle bounce */}
        {result.newlyUnlockedLevelId && nextLevelTitle && (
          <motion.div
            initial={{ y: 12, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.15 }}
            className="rounded-2xl bg-sky-50 border-2 border-sky-300 px-5 py-4 flex items-center justify-center gap-3 text-left"
          >
            <Sparkles className="w-5 h-5 text-sky-600 shrink-0" />
            <div className="text-sm text-sky-950">
              <strong>¡Nivel {result.newlyUnlockedLevelId} desbloqueado!</strong> Ya puedes
              continuar con <em>{nextLevelTitle}</em>.
            </div>
          </motion.div>
        )}

        {/* Tactile Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          {passed && hasNextLevel && (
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
            className={`${
              passed
                ? 'duo-btn-surface text-slate-800'
                : 'duo-btn-amber'
            } w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm sm:text-base cursor-pointer`}
          >
            <RotateCcw className="w-4 h-4" />
            <span>{passed ? 'Repasar nivel' : 'Intentar de nuevo'}</span>
          </button>

          <button
            type="button"
            onClick={onBackToMap}
            className="duo-btn-surface w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base text-slate-600 cursor-pointer"
          >
            <Map className="w-4 h-4" />
            <span>Volver al Mapa</span>
          </button>
        </div>
      </section>
    </motion.main>
  );
};
