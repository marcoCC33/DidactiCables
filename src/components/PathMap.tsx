import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  FastForward,
  Lock,
  Play,
  RotateCcw,
  ShieldCheck,
  Star,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ALL_LEVELS, buildUnitSkipExamQuestions, CURRICULUM } from '../data/curriculum';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { Level, Unit, UserProgress } from '../types/circuit';
import { canTakeUnitSkipExam, isLevelUnlocked } from '../utils/storage';
import { LevelNode, NodeVisualState } from './LevelNode';
import { MathText } from './MathText';
import { UnitBanner } from './UnitBanner';
import { UnitSummaryDrawer } from './UnitSummaryDrawer';

interface PathMapProps {
  progress: UserProgress;
  onSelectLevel: (levelId: number) => void;
  onResumeLevel: (levelId: number) => void;
  onRestartLevel: (levelId: number) => void;
  onStartUnitSkipExam: (unitId: number) => void;
  onDisableTeacherUnlock: () => void;
}

const ZIGZAG_OFFSETS = [-44, 44, -48, 48, -44, 44];

function computeStars(bestScore: number): 0 | 1 | 2 | 3 {
  if (bestScore >= 100) return 3;
  if (bestScore >= 75) return 2;
  if (bestScore > 0) return 1;
  return 1;
}

const POPOVER_BTN_CLASS = {
  green: 'duo-btn-green',
  blue: 'duo-btn-blue',
  purple: 'duo-btn-violet',
} as const;

const WIRE_COLORS = {
  green: { sheath: '#047857', core: '#10B981', glow: '#34D399' },
  blue: { sheath: '#0369A1', core: '#0EA5E9', glow: '#38BDF8' },
  purple: { sheath: '#6D28D9', core: '#8B5CF6', glow: '#A78BFA' },
  gold: { sheath: '#B45309', core: '#F59E0B', glow: '#FDE047' },
} as const;

export const PathMap: React.FC<PathMapProps> = ({
  progress,
  onSelectLevel,
  onResumeLevel,
  onRestartLevel,
  onStartUnitSkipExam,
  onDisableTeacherUnlock,
}) => {
  const [selectedLevelId, setSelectedLevelId] = useState<number | null>(null);
  const [pendingSkipUnit, setPendingSkipUnit] = useState<Unit | null>(null);
  const [summaryUnit, setSummaryUnit] = useState<Unit | null>(null);
  const [showContinueFab, setShowContinueFab] = useState(false);

  const currentNodeRef = useRef<HTMLDivElement | null>(null);

  useBodyScrollLock(selectedLevelId !== null || pendingSkipUnit !== null);

  const completedCount = ALL_LEVELS.filter(
    (lvl) => progress.completedLevels[lvl.id]?.completed
  ).length;
  const isFirstVisit = completedCount === 0;

  const nextIncompleteLevel = ALL_LEVELS.find(
    (lvl) =>
      isLevelUnlocked(lvl.id, progress) &&
      !progress.completedLevels[lvl.id]?.completed
  );
  const currentLevel =
    nextIncompleteLevel ?? ALL_LEVELS[ALL_LEVELS.length - 1];
  const nextIncompleteUnit = nextIncompleteLevel
    ? CURRICULUM.find((u) => u.id === nextIncompleteLevel.unitId)
    : undefined;

  useEffect(() => {
    if (!nextIncompleteLevel) {
      setShowContinueFab(false);
      return;
    }
    const el = currentNodeRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowContinueFab(!entry.isIntersecting);
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [nextIncompleteLevel?.id]);

  useEffect(() => {
    if (selectedLevelId === null && pendingSkipUnit === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPendingSkipUnit(null);
        setSelectedLevelId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedLevelId, pendingSkipUnit]);

  const selectedLevel: Level | undefined =
    selectedLevelId !== null
      ? ALL_LEVELS.find((l) => l.id === selectedLevelId)
      : undefined;
  const selectedUnit: Unit | undefined = selectedLevel
    ? CURRICULUM.find((u) => u.id === selectedLevel.unitId)
    : undefined;

  const getNodeState = (levelId: number): NodeVisualState => {
    if (progress.completedLevels[levelId]?.completed) return 'done';
    if (isLevelUnlocked(levelId, progress)) return 'current';
    return 'locked';
  };

  const handleScrollToCurrent = () => {
    currentNodeRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setSelectedLevelId(currentLevel.id);
  };

  const pendingSkipQuestionsCount = pendingSkipUnit
    ? buildUnitSkipExamQuestions(pendingSkipUnit.id).length
    : 0;
  const pendingSkipRequiredCount = Math.ceil(pendingSkipQuestionsCount * 0.75);

  return (
    <div className="space-y-8 pb-24 lg:pb-12">
      {/* Compact notice when Teacher Evaluation Mode is active */}
      {progress.teacherUnlockAll && (
        <div className="rounded-2xl bg-sky-50 border border-sky-200 px-4 py-3 flex flex-wrap items-center justify-between gap-2.5 text-xs sm:text-sm text-sky-900">
          <span className="inline-flex items-center gap-2 font-medium">
            <ShieldCheck className="w-4 h-4 text-sky-600 shrink-0" />
            <span>
              <strong>Modo Evaluación Docente:</strong> los 6 niveles están desbloqueados.
            </span>
          </span>
          <button
            type="button"
            onClick={onDisableTeacherUnlock}
            className="px-3 py-1 rounded-full bg-white hover:bg-sky-100 border border-sky-200 font-display text-xs font-extrabold text-sky-800 cursor-pointer"
          >
            Salir
          </button>
        </div>
      )}

      {/* 3 Units + Zigzag Path Nodes */}
      {CURRICULUM.map((unit) => {
        const unitCompletedCount = unit.levels.filter(
          (l) => progress.completedLevels[l.id]?.completed
        ).length;
        const isUnitPerfect = unit.levels.every((l) => {
          const c = progress.completedLevels[l.id];
          return Boolean(c?.completed && c.bestScore >= 100);
        });
        const canSkip = canTakeUnitSkipExam(unit.id, progress);

        return (
          <section
            key={unit.id}
            id={`unit-section-${unit.id}`}
            aria-label={`Unidad ${unit.id}: ${unit.title}`}
            className="space-y-6 scroll-mt-24"
          >
            <UnitBanner
              unit={unit}
              completedCount={unitCompletedCount}
              isPerfect={isUnitPerfect}
              canSkipUnit={canSkip}
              onOpenUnitSummary={setSummaryUnit}
              onRequestSkipUnit={setPendingSkipUnit}
            />

            {/* Zigzag path container (B + C cable, golden when unit has all stars) */}
            <div className="relative flex flex-col items-center py-3 overflow-x-clip">
              {unit.levels.length >= 2 && (() => {
                const startX =
                  120 + (ZIGZAG_OFFSETS[(unit.levels[0].id - 1) % ZIGZAG_OFFSETS.length] ?? -44);
                const endX =
                  120 + (ZIGZAG_OFFSETS[(unit.levels[1].id - 1) % ZIGZAG_OFFSETS.length] ?? 44);

                const term1X = startX;
                const term1Y = 112;
                const term2X = endX - 36;
                const term2Y = 224;
                const wirePath = `M ${term1X} ${term1Y} C ${term1X} 186, ${term1X + 12} ${term2Y}, ${term2X} ${term2Y}`;

                const isNode1Done = Boolean(
                  progress.completedLevels[unit.levels[0].id]?.completed
                );
                const activePalette = isUnitPerfect
                  ? WIRE_COLORS.gold
                  : WIRE_COLORS[unit.accentColor];
                const terminalColor = isNode1Done ? activePalette.sheath : '#94A3B8';

                return (
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 240 268"
                    className="pointer-events-none absolute top-3 left-1/2 -translate-x-1/2 w-[240px] h-[268px] overflow-visible"
                  >
                    {isNode1Done ? (
                      <>
                        <path
                          d={wirePath}
                          fill="none"
                          stroke={activePalette.core}
                          strokeWidth="3.5"
                          strokeLinecap="round"
                        />
                        {['0s', '-0.75s', '-1.5s'].map((beginOffset) => (
                          <g key={beginOffset} className="wire-electron">
                            <circle r="6" fill={activePalette.glow} opacity="0.35">
                              <animateMotion
                                dur="2.25s"
                                begin={beginOffset}
                                repeatCount="indefinite"
                                path={wirePath}
                              />
                            </circle>
                            <circle
                              r="3.2"
                              fill="#FFFFFF"
                              stroke={activePalette.sheath}
                              strokeWidth="1.2"
                            >
                              <animateMotion
                                dur="2.25s"
                                begin={beginOffset}
                                repeatCount="indefinite"
                                path={wirePath}
                              />
                            </circle>
                          </g>
                        ))}
                      </>
                    ) : (
                      <path
                        d={wirePath}
                        fill="none"
                        stroke="#CBD5E1"
                        strokeWidth="2.8"
                        strokeDasharray="6 6"
                        strokeLinecap="round"
                      />
                    )}

                    {/* Terminal connectors */}
                    <rect
                      x={term1X - 5}
                      y={term1Y - 3}
                      width="10"
                      height="8"
                      rx="2.5"
                      fill={terminalColor}
                    />
                    <circle cx={term1X} cy={term1Y + 5} r="2.2" fill="#FFFFFF" />

                    <rect
                      x={term2X - 5}
                      y={term2Y - 5}
                      width="8"
                      height="10"
                      rx="2.5"
                      fill={terminalColor}
                    />
                    <circle cx={term2X - 5} cy={term2Y} r="2.2" fill="#FFFFFF" />
                  </svg>
                );
              })()}

              <div className="relative z-10 flex flex-col items-center gap-10 w-full">
                {unit.levels.map((level) => {
                  const state = getNodeState(level.id);
                  const completion = progress.completedLevels[level.id];
                  const stars = completion?.completed
                    ? computeStars(completion.bestScore)
                    : 0;
                  const offsetX =
                    ZIGZAG_OFFSETS[(level.id - 1) % ZIGZAG_OFFSETS.length] ?? 0;
                  const isPrimaryCurrent = level.id === currentLevel.id;

                  return (
                    <LevelNode
                      key={level.id}
                      level={level}
                      accentColor={unit.accentColor}
                      state={state}
                      stars={stars}
                      isFirstVisit={isFirstVisit && level.id === 1}
                      hasInProgress={Boolean(progress.inProgressLevels[level.id])}
                      showMascot={isPrimaryCurrent}
                      isSelected={selectedLevelId === level.id}
                      offsetX={offsetX}
                      nodeRef={isPrimaryCurrent ? currentNodeRef : undefined}
                      onSelect={() =>
                        setSelectedLevelId((prev) =>
                          prev === level.id ? null : level.id
                        )
                      }
                    />
                  );
                })}
              </div>
            </div>
          </section>
        );
      })}

      {/* Node Detail Popover / Bottom Sheet */}
      <AnimatePresence>
        {selectedLevel && selectedUnit && (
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
              onClick={() => setSelectedLevelId(null)}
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
                const state = getNodeState(selectedLevel.id);
                const completion = progress.completedLevels[selectedLevel.id];
                const savedSession = progress.inProgressLevels[selectedLevel.id];
                const stars = completion?.completed
                  ? computeStars(completion.bestScore)
                  : 0;
                const canSkip = canTakeUnitSkipExam(selectedUnit.id, progress);

                return (
                  <>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-display text-xs font-extrabold uppercase tracking-wider text-slate-500">
                          Unidad {selectedUnit.id} · Nivel {selectedLevel.id}
                        </p>
                        <h3
                          id="level-popover-title"
                          className="mt-0.5 font-display text-xl font-black text-slate-900 leading-snug"
                        >
                          {selectedLevel.title}
                        </h3>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedLevelId(null)}
                        aria-label="Cerrar detalles del nivel"
                        className="w-9 h-9 rounded-xl hover:bg-stone-100 text-slate-500 flex items-center justify-center shrink-0 cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      <MathText text={selectedLevel.subtitle} />
                    </p>

                    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500">
                      <span>Teoría + 4 ejercicios</span>
                      {state === 'done' && completion && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 font-display font-extrabold text-amber-600">
                            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                            {stars}/3 ({completion.bestScore}%)
                          </span>
                        </>
                      )}
                    </div>

                    {state === 'locked' ? (
                      <div className="space-y-3 pt-1">
                        <div className="rounded-2xl bg-stone-100 border border-stone-200 px-4 py-3 flex items-center gap-2.5 text-sm text-slate-700">
                          <Lock className="w-4 h-4 text-slate-500 shrink-0" />
                          <span>
                            Completa el <strong>Nivel {selectedLevel.id - 1}</strong> para
                            desbloquear este contenido.
                          </span>
                        </div>

                        {canSkip && (
                          <button
                            type="button"
                            onClick={() => {
                              const unitToSkip = selectedUnit;
                              setSelectedLevelId(null);
                              setPendingSkipUnit(unitToSkip);
                            }}
                            className="duo-btn-amber w-full inline-flex items-center justify-center gap-2 py-3 px-5 text-sm cursor-pointer"
                          >
                            <FastForward className="w-4 h-4" />
                            <span>Saltar a Unidad {selectedUnit.id}</span>
                          </button>
                        )}
                      </div>
                    ) : savedSession ? (
                      <div className="space-y-3 pt-1">
                        <div className="rounded-2xl bg-sky-50 border border-sky-200 px-4 py-3 space-y-2">
                          <div className="flex items-center justify-between gap-2 text-xs font-semibold text-sky-900">
                            <span>Progreso guardado</span>
                            <span className="font-mono font-bold tabular-nums">
                              Ejercicio {savedSession.exerciseIndex + 1} de{' '}
                              {selectedLevel.exercises.length}
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            {selectedLevel.exercises.map((ex, idx) => (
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

                        <button
                          type="button"
                          onClick={() => {
                            const id = selectedLevel.id;
                            setSelectedLevelId(null);
                            onResumeLevel(id);
                          }}
                          className={`${POPOVER_BTN_CLASS[selectedUnit.accentColor]} w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 text-base cursor-pointer`}
                        >
                          <Play className="w-4 h-4 fill-current" />
                          <span>Continuar donde quedaste</span>
                        </button>

                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              const id = selectedLevel.id;
                              setSelectedLevelId(null);
                              onSelectLevel(id);
                            }}
                            className="duo-btn-surface inline-flex items-center justify-center gap-1.5 py-2.5 px-3 text-xs sm:text-sm text-slate-700 cursor-pointer"
                          >
                            <BookOpen className="w-4 h-4" />
                            <span>Ver teoría</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              const id = selectedLevel.id;
                              setSelectedLevelId(null);
                              onRestartLevel(id);
                            }}
                            className="duo-btn-surface inline-flex items-center justify-center gap-1.5 py-2.5 px-3 text-xs sm:text-sm text-slate-600 cursor-pointer"
                          >
                            <RotateCcw className="w-4 h-4" />
                            <span>Reiniciar</span>
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          const id = selectedLevel.id;
                          setSelectedLevelId(null);
                          onSelectLevel(id);
                        }}
                        className={`${POPOVER_BTN_CLASS[selectedUnit.accentColor]} w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 text-base cursor-pointer`}
                      >
                        {state === 'done' ? (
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
                      </button>
                    )}
                  </>
                );
              })()}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Skip Unit Confirmation Modal (asks before launching placement exam) */}
      <AnimatePresence>
        {pendingSkipUnit && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="skip-unit-confirm-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              onClick={() => setPendingSkipUnit(null)}
              className="fixed inset-0 bg-slate-900/45 backdrop-blur-[2px]"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
              className="relative z-10 w-full max-w-md rounded-3xl bg-white border-2 border-stone-200 p-6 sm:p-7 shadow-2xl space-y-5"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="w-12 h-12 rounded-2xl bg-amber-100 border border-amber-200 text-amber-700 flex items-center justify-center shrink-0">
                  <FastForward className="w-6 h-6" />
                </span>
                <button
                  type="button"
                  onClick={() => setPendingSkipUnit(null)}
                  aria-label="Cerrar confirmación"
                  className="w-9 h-9 rounded-xl hover:bg-stone-100 text-slate-500 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-2">
                <p className="font-display text-xs font-extrabold uppercase tracking-wider text-amber-700">
                  Examen de ubicación · Unidad {pendingSkipUnit.id}
                </p>
                <h3
                  id="skip-unit-confirm-title"
                  className="font-display text-xl font-black text-slate-900"
                >
                  ¿Deseas saltar a {pendingSkipUnit.title}?
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Para desbloquear esta unidad sin completar los niveles previos, debes
                  presentar un examen que evalúa tus conocimientos de las unidades
                  anteriores.
                </p>
              </div>

              <div className="rounded-2xl bg-stone-50 border border-stone-200 p-4 space-y-1.5 text-xs sm:text-sm text-slate-700">
                <div>
                  • <strong>{pendingSkipQuestionsCount} reactivos</strong> de las unidades previas.
                </div>
                <div>• 1 solo intento por pregunta (sin pistas).</div>
                <div>
                  • Necesitas al menos{' '}
                  <strong>
                    {pendingSkipRequiredCount}/{pendingSkipQuestionsCount} aciertos
                  </strong>{' '}
                  (75%) para desbloquear (+60 XP).
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    const id = pendingSkipUnit.id;
                    setPendingSkipUnit(null);
                    onStartUnitSkipExam(id);
                  }}
                  className="duo-btn-amber w-full sm:flex-1 inline-flex items-center justify-center gap-2 py-3 px-5 text-sm cursor-pointer"
                >
                  <span>Comenzar examen</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setPendingSkipUnit(null)}
                  className="duo-btn-surface w-full sm:w-auto py-3 px-5 text-sm text-slate-600 cursor-pointer"
                >
                  Cancelar
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Sticky "Continuar" pill: colored by active unit, hidden once all levels are completed */}
      <AnimatePresence>
        {showContinueFab && nextIncompleteLevel && nextIncompleteUnit && (
          <div className="sticky bottom-20 lg:bottom-6 z-20 flex justify-end pointer-events-none">
            <motion.button
              type="button"
              initial={{ y: 16, opacity: 0, scale: 0.92 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 16, opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.18 }}
              onClick={handleScrollToCurrent}
              className={`pointer-events-auto ${POPOVER_BTN_CLASS[nextIncompleteUnit.accentColor]} inline-flex items-center gap-2 px-5 py-3 !rounded-full text-sm shadow-lg cursor-pointer`}
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Continuar · Nivel {nextIncompleteLevel.id}</span>
            </motion.button>
          </div>
        )}
      </AnimatePresence>

      {/* Unit Summary Drawer */}
      <UnitSummaryDrawer unit={summaryUnit} onClose={() => setSummaryUnit(null)} />
    </div>
  );
};
