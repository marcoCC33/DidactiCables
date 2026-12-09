import React from 'react';
import { ArrowRight, BookOpen, FastForward, Lock, Play, RotateCcw, Star, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { canTakeUnitSkipExam, computeStars } from '../../../domain/progress/unlockRules';
import { Level, Unit, UserProgress } from '../../../types/circuit';
import { Button, IconButton } from '../../atoms';
import { NodeVisualState } from '../../LevelNode';
import { MathText } from '../../MathText';

interface LevelPopoverModalProps {
  level: Level | undefined;
  unit: Unit | undefined;
  nodeState: NodeVisualState | null;
  progress: UserProgress;
  onClose: () => void;
  onSelectLevel: (levelId: number) => void;
  onResumeLevel: (levelId: number) => void;
  onRestartLevel: (levelId: number) => void;
  onRequestSkipUnit: (unit: Unit) => void;
}

const ACCENT_TO_VARIANT = {
  green: 'green',
  blue: 'blue',
  purple: 'violet',
} as const;

export const LevelPopoverModal: React.FC<LevelPopoverModalProps> = ({
  level,
  unit,
  nodeState,
  progress,
  onClose,
  onSelectLevel,
  onResumeLevel,
  onRestartLevel,
  onRequestSkipUnit,
}) => {
  const open = Boolean(level && unit && nodeState);

  return (
    <AnimatePresence>
      {open && level && unit && nodeState && (
        <div
          className="fixed inset-0 z-40 flex items-end sm:items-center justify-center p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="level-popover-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/35 backdrop-blur-[1px]"
          />

          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
            className="relative z-10 w-full sm:max-w-sm rounded-t-3xl sm:rounded-3xl bg-white border-t-2 sm:border-2 border-stone-200 p-6 pb-8 sm:pb-6 shadow-2xl space-y-4"
          >
            {(() => {
              const completion = progress.completedLevels[level.id];
              const savedSession = progress.inProgressLevels[level.id];
              const stars = completion?.completed ? computeStars(completion.bestScore) : 0;
              const canSkip = canTakeUnitSkipExam(unit.id, progress);

              return (
                <>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-display text-xs font-extrabold uppercase tracking-wider text-slate-500">
                        Unidad {unit.id} · Nivel {level.id}
                      </p>
                      <h3
                        id="level-popover-title"
                        className="mt-0.5 font-display text-xl font-black text-slate-900 leading-snug"
                      >
                        {level.title}
                      </h3>
                    </div>

                    <IconButton size="sm" onClick={onClose} aria-label="Cerrar detalles del nivel">
                      <X className="w-4 h-4" />
                    </IconButton>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    <MathText text={level.subtitle} />
                  </p>

                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500">
                    <span>Teoría + 4 ejercicios</span>
                    {nodeState === 'done' && completion && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 font-display font-extrabold text-amber-600">
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                          {stars}/3 ({completion.bestScore}%)
                        </span>
                      </>
                    )}
                  </div>

                  {nodeState === 'locked' ? (
                    <div className="space-y-3 pt-1">
                      <div className="rounded-2xl bg-stone-100 border border-stone-200 px-4 py-3 flex items-center gap-2.5 text-sm text-slate-700">
                        <Lock className="w-4 h-4 text-slate-500 shrink-0" />
                        <span>
                          Completa el <strong>Nivel {level.id - 1}</strong> para desbloquear este
                          contenido.
                        </span>
                      </div>

                      {canSkip && (
                        <Button
                          variant="amber"
                          fullWidth
                          onClick={() => {
                            onClose();
                            onRequestSkipUnit(unit);
                          }}
                          className="py-3 px-5 text-sm"
                        >
                          <FastForward className="w-4 h-4" />
                          <span>Saltar a Unidad {unit.id}</span>
                        </Button>
                      )}
                    </div>
                  ) : savedSession ? (
                    <div className="space-y-3 pt-1">
                      <div className="rounded-2xl bg-sky-50 border border-sky-200 px-4 py-3 space-y-2">
                        <div className="flex items-center justify-between gap-2 text-xs font-semibold text-sky-900">
                          <span>Progreso guardado</span>
                          <span className="font-mono font-bold tabular-nums">
                            Ejercicio {savedSession.exerciseIndex + 1} de {level.exercises.length}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          {level.exercises.map((ex, idx) => (
                            <div
                              key={ex.id}
                              className={`h-2 flex-1 rounded-full ${
                                idx < savedSession.exerciseIndex
                                  ? 'bg-[#58CC02]'
                                  : idx === savedSession.exerciseIndex
                                    ? 'bg-[#1CB0F6]'
                                    : 'bg-sky-200/80'
                              }`}
                            />
                          ))}
                        </div>
                      </div>

                      <Button
                        variant={ACCENT_TO_VARIANT[unit.accentColor]}
                        fullWidth
                        onClick={() => {
                          const id = level.id;
                          onClose();
                          onResumeLevel(id);
                        }}
                        className="py-3.5 px-6 text-base"
                      >
                        <Play className="w-4 h-4 fill-current" />
                        <span>Continuar donde quedaste</span>
                      </Button>

                      <div className="grid grid-cols-2 gap-2">
                        <Button
                          variant="surface"
                          onClick={() => {
                            const id = level.id;
                            onClose();
                            onSelectLevel(id);
                          }}
                          className="py-2.5 px-3 text-xs sm:text-sm text-slate-700"
                        >
                          <BookOpen className="w-4 h-4" />
                          <span>Ver teoría</span>
                        </Button>

                        <Button
                          variant="surface"
                          onClick={() => {
                            const id = level.id;
                            onClose();
                            onRestartLevel(id);
                          }}
                          className="py-2.5 px-3 text-xs sm:text-sm text-slate-600"
                        >
                          <RotateCcw className="w-4 h-4" />
                          <span>Reiniciar</span>
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <Button
                      variant={ACCENT_TO_VARIANT[unit.accentColor]}
                      fullWidth
                      onClick={() => {
                        const id = level.id;
                        onClose();
                        onSelectLevel(id);
                      }}
                      className="py-3.5 px-6 text-base"
                    >
                      {nodeState === 'done' ? (
                        <>
                          <RotateCcw className="w-4 h-4" />
                          <span>Repasar nivel</span>
                        </>
                      ) : (
                        <>
                          <span>Iniciar</span>
                          <ArrowRight className="w-5 h-5" />
                        </>
                      )}
                    </Button>
                  )}
                </>
              );
            })()}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
