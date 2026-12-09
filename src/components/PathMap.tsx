import React, { useEffect, useRef, useState } from 'react';
import { Play, ShieldCheck } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ALL_LEVELS, CURRICULUM } from '../data/curriculum';
import { canTakeUnitSkipExam, computeStars, isLevelUnlocked } from '../domain/progress/unlockRules';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { Level, Unit, UserProgress } from '../types/circuit';
import { LevelNode, NodeVisualState } from './LevelNode';
import { LevelPopoverModal } from './organisms/path/LevelPopoverModal';
import { SkipExamConfirmModal } from './organisms/path/SkipExamConfirmModal';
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
    if (!nextIncompleteLevel) return;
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
  }, [nextIncompleteLevel]);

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

  return (
    <>
      <div className="space-y-8 pb-24 lg:pb-12">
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

      {CURRICULUM.map((unit) => {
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
              isPerfect={isUnitPerfect}
              canSkipUnit={canSkip}
              onOpenUnitSummary={setSummaryUnit}
              onRequestSkipUnit={setPendingSkipUnit}
            />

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

        <AnimatePresence>
          {showContinueFab && Boolean(nextIncompleteLevel) && nextIncompleteLevel && nextIncompleteUnit && (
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
      </div>

      <LevelPopoverModal
        level={selectedLevel}
        unit={selectedUnit}
        nodeState={selectedLevel ? getNodeState(selectedLevel.id) : null}
        progress={progress}
        onClose={() => setSelectedLevelId(null)}
        onSelectLevel={onSelectLevel}
        onResumeLevel={onResumeLevel}
        onRestartLevel={onRestartLevel}
        onRequestSkipUnit={setPendingSkipUnit}
      />

      <SkipExamConfirmModal
        unit={pendingSkipUnit}
        onClose={() => setPendingSkipUnit(null)}
        onConfirmStart={onStartUnitSkipExam}
      />

      <UnitSummaryDrawer unit={summaryUnit} onClose={() => setSummaryUnit(null)} />
    </>
  );
};
