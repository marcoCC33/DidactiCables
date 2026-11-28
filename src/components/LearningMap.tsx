import React from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronRight,
  FastForward,
  Flame,
  Lock,
  Play,
  RotateCcw,
  ShieldCheck,
  Trophy,
  Zap,
} from 'lucide-react';
import { motion } from 'motion/react';
import { ALL_LEVELS, CURRICULUM } from '../data/curriculum';
import { UserProgress } from '../types/circuit';
import { canTakeUnitSkipExam, isLevelUnlocked } from '../utils/storage';

interface LearningMapProps {
  progress: UserProgress;
  onSelectLevel: (levelId: number) => void;
  onStartUnitSkipExam: (unitId: number) => void;
  onDisableTeacherUnlock: () => void;
  onOpenFormula: () => void;
}

const UNIT_STYLES = {
  green: {
    header: 'bg-[#EEF4E8] border-[#58CC02]',
    kicker: 'text-[#2B6C00]',
    nodeActive: 'bg-[#58CC02] border-[#46A302] ring-[#D7FFB8]',
    cardActive: 'border-[#58CC02]',
    btnActive: 'duo-btn-green',
    tabDot: 'bg-[#58CC02]',
  },
  blue: {
    header: 'bg-[#D2ECFF]/65 border-[#1CB0F6]',
    kicker: 'text-[#006599]',
    nodeActive: 'bg-[#1CB0F6] border-[#1899D6] ring-[#D2ECFF]',
    cardActive: 'border-[#1CB0F6]',
    btnActive: 'duo-btn-blue',
    tabDot: 'bg-[#1CB0F6]',
  },
  purple: {
    header: 'bg-[#F3E5FF]/80 border-[#CE82FF]',
    kicker: 'text-[#581C87]',
    nodeActive: 'bg-[#A55EEA] border-[#7B1F60] ring-[#F3E5FF]',
    cardActive: 'border-[#CE82FF]',
    btnActive: 'duo-btn-blue',
    tabDot: 'bg-[#A55EEA]',
  },
} as const;

export const LearningMap: React.FC<LearningMapProps> = ({
  progress,
  onSelectLevel,
  onStartUnitSkipExam,
  onDisableTeacherUnlock,
  onOpenFormula,
}) => {
  const completedCount = ALL_LEVELS.filter(
    (lvl) => progress.completedLevels[lvl.id]?.completed
  ).length;
  const overallPercent = Math.round((completedCount / ALL_LEVELS.length) * 100);

  const nextActiveLevel =
    ALL_LEVELS.find(
      (lvl) =>
        isLevelUnlocked(lvl.id, progress) &&
        !progress.completedLevels[lvl.id]?.completed
    ) ?? ALL_LEVELS[ALL_LEVELS.length - 1];

  const allCompleted = completedCount === ALL_LEVELS.length;

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Main Learning Path Column */}
        <div className="lg:col-span-8 space-y-6">
          {/* Focused Hero Banner */}
          <section className="duo-card p-6 sm:p-7">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="space-y-2 max-w-xl">
                <p className="font-display text-xs font-extrabold text-[#2B6C00] tracking-wide">
                  Curso interactivo · Corriente Directa (CD)
                </p>
                <h1 className="font-display text-2xl sm:text-[32px] font-black text-[#171E12] leading-tight">
                  Circuitos Eléctricos paso a paso
                </h1>
                <p className="text-sm sm:text-[15px] text-[#3F4A36] leading-relaxed">
                  Domina desde la Ley de Ohm hasta nodos y mallas con teoría clara,
                  diagramas ANSI/IEEE y práctica guiada.
                </p>
              </div>

              <div className="shrink-0">
                <button
                  type="button"
                  onClick={() => onSelectLevel(nextActiveLevel.id)}
                  className="duo-btn-green w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#58CC02] focus-visible:ring-offset-2"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>
                    {allCompleted
                      ? 'Repasar Nivel 6'
                      : completedCount === 0
                        ? 'Comenzar Nivel 1'
                        : `Continuar Nivel ${nextActiveLevel.id}`}
                  </span>
                </button>
              </div>
            </div>
          </section>

          {/* Teacher Evaluation Mode Active Banner */}
          {progress.teacherUnlockAll && (
            <div className="rounded-2xl bg-[#D2ECFF]/60 border-2 border-[#1CB0F6] px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 text-sm text-[#004B73]">
                <ShieldCheck className="w-5 h-5 text-[#006599] shrink-0" />
                <span>
                  <strong>Modo Evaluación Docente activo:</strong> todos los niveles están
                  desbloqueados para revisión libre.
                </span>
              </div>
              <button
                type="button"
                onClick={onDisableTeacherUnlock}
                className="duo-btn-surface px-4 py-1.5 text-xs text-[#004B73] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Volver a modo estudiante
              </button>
            </div>
          )}

          {/* Quick Unit Jump Navigation */}
          <nav
            aria-label="Saltar a unidad"
            className="flex items-center gap-2.5 overflow-x-auto pb-1"
          >
            {CURRICULUM.map((unit) => {
              const done = unit.levels.filter(
                (l) => progress.completedLevels[l.id]?.completed
              ).length;
              return (
                <button
                  key={unit.id}
                  type="button"
                  onClick={() => {
                    const el = document.getElementById(`unit-section-${unit.id}`);
                    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="duo-btn-surface inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm text-[#171E12] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Unidad {unit.id}</span>
                  <span className="text-[#6F7B64] font-normal font-sans hidden sm:inline">
                    · {unit.title}
                  </span>
                  <span
                    className={`font-mono text-xs font-bold tabular-nums ${
                      done === unit.levels.length ? 'text-[#2B6C00]' : 'text-[#6F7B64]'
                    }`}
                  >
                    {done}/{unit.levels.length}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Visual 3-Unit / 6-Level Path */}
          <div className="space-y-8">
            {CURRICULUM.map((unit) => {
              const unitLevelsCompleted = unit.levels.filter(
                (lvl) => progress.completedLevels[lvl.id]?.completed
              ).length;
              const showSkipExam = canTakeUnitSkipExam(unit.id, progress);
              const style = UNIT_STYLES[unit.accentColor];

              return (
                <section
                  key={unit.id}
                  id={`unit-section-${unit.id}`}
                  aria-labelledby={`unit-heading-${unit.id}`}
                  className="space-y-4 scroll-mt-24"
                >
                  {/* Tactile Unit Header Banner */}
                  <div
                    className={`rounded-[20px] border-2 border-b-4 p-5 sm:p-6 ${style.header}`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className={`font-display text-xs font-extrabold ${style.kicker}`}>
                        Unidad {unit.id} · {unitLevelsCompleted}/{unit.levels.length} completados
                      </span>
                      <span className="text-xs font-mono font-bold text-[#3F4A36] tabular-nums">
                        {unit.levels.length * 4} ejercicios
                      </span>
                    </div>
                    <div className="mt-1.5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                      <div>
                        <h2
                          id={`unit-heading-${unit.id}`}
                          className="font-display text-xl sm:text-2xl font-black text-[#171E12]"
                        >
                          {unit.title}
                        </h2>
                        <p className="mt-1 text-sm text-[#3F4A36] leading-relaxed max-w-2xl">
                          {unit.description}
                        </p>
                      </div>

                      {showSkipExam && (
                        <button
                          type="button"
                          onClick={() => onStartUnitSkipExam(unit.id)}
                          className="duo-btn-surface inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm text-[#171E12] whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <FastForward className="w-4 h-4 text-[#FF9600]" />
                          <span>Saltar aquí (Examen)</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Connected Level Path */}
                  <div className="relative pl-5 sm:pl-8 space-y-4">
                    <div
                      aria-hidden="true"
                      className="absolute left-[1.22rem] sm:left-[1.97rem] top-8 bottom-8 w-[3px] rounded-full bg-[#E5E7EB]"
                    />

                    {unit.levels.map((level) => {
                      const completion = progress.completedLevels[level.id];
                      const completed = Boolean(completion?.completed);
                      const unlocked = isLevelUnlocked(level.id, progress);
                      const isCurrent = unlocked && !completed;

                      return (
                        <motion.div
                          key={level.id}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.2 }}
                          className="relative flex items-stretch gap-4 sm:gap-5"
                        >
                          {/* Circular Tactile Path Node */}
                          <div className="relative z-10 flex flex-col items-center justify-center shrink-0">
                            <button
                              type="button"
                              disabled={!unlocked}
                              onClick={() => unlocked && onSelectLevel(level.id)}
                              aria-label={
                                unlocked
                                  ? `Abrir Nivel ${level.id}: ${level.title}`
                                  : `Nivel ${level.id} bloqueado`
                              }
                              className={`w-11 h-11 sm:w-12 sm:h-12 rounded-full border-2 border-b-4 flex items-center justify-center font-mono font-bold text-sm sm:text-base transition-transform active:translate-y-[2px] active:border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#58CC02] focus-visible:ring-offset-2 ${
                                completed
                                  ? 'bg-[#58CC02] border-[#46A302] text-white cursor-pointer'
                                  : isCurrent
                                    ? `${style.nodeActive} text-white ring-4 cursor-pointer`
                                    : 'bg-[#E5E7EB] border-[#CBD5E1] text-[#6F7B64] cursor-not-allowed'
                              }`}
                            >
                              {completed ? (
                                <Check className="w-5 h-5" strokeWidth={3} />
                              ) : unlocked ? (
                                level.id
                              ) : (
                                <Lock className="w-4 h-4" />
                              )}
                            </button>
                          </div>

                          {/* Tactile Level Card */}
                          <div
                            onClick={() => unlocked && onSelectLevel(level.id)}
                            role={unlocked ? 'button' : undefined}
                            tabIndex={unlocked ? 0 : -1}
                            onKeyDown={(e) => {
                              if (unlocked && (e.key === 'Enter' || e.key === ' ')) {
                                e.preventDefault();
                                onSelectLevel(level.id);
                              }
                            }}
                            className={`flex-1 rounded-[20px] border-2 border-b-4 p-5 sm:p-6 transition-all ${
                              completed
                                ? 'bg-white border-[#DAE7CC] hover:border-[#58CC02] cursor-pointer active:translate-y-[1px]'
                                : isCurrent
                                  ? `bg-white ${style.cardActive} cursor-pointer active:translate-y-[1px]`
                                  : 'bg-[#F7F9F5] border-[#E5E7EB] opacity-80 cursor-not-allowed'
                            }`}
                          >
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                              <div className="space-y-1.5">
                                <div className="flex flex-wrap items-center gap-2 text-xs text-[#6F7B64] font-semibold">
                                  <span className="font-mono font-bold text-[#171E12]">
                                    Nivel {level.id}
                                  </span>
                                  <span aria-hidden="true">·</span>
                                  <span>Teoría + 4 ejercicios</span>
                                  <span aria-hidden="true">·</span>
                                  <span>~{level.estimatedMinutes} min</span>
                                  {completed && completion && (
                                    <>
                                      <span aria-hidden="true">·</span>
                                      <span className="font-mono font-bold text-[#2B6C00] tabular-nums">
                                        Mejor: {completion.bestScore}% ({completion.bestCorrect}/4)
                                      </span>
                                    </>
                                  )}
                                </div>

                                <h3 className="font-display text-lg font-extrabold text-[#171E12]">
                                  {level.title}
                                </h3>
                                <p className="text-sm text-[#3F4A36] leading-snug">
                                  {level.subtitle}
                                </p>
                              </div>

                              <div className="shrink-0">
                                {completed ? (
                                  <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-[#D7FFB8]/70 border-2 border-[#58CC02]/40 text-[#1E5000] font-display text-xs sm:text-sm font-extrabold whitespace-nowrap">
                                    <RotateCcw className="w-3.5 h-3.5" />
                                    Repasar
                                  </span>
                                ) : isCurrent ? (
                                  <span
                                    className={`${style.btnActive} inline-flex items-center gap-1.5 px-5 py-2.5 text-xs sm:text-sm whitespace-nowrap`}
                                  >
                                    Iniciar
                                    <ArrowRight className="w-4 h-4" />
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center gap-1.5 text-xs font-display font-bold text-[#6F7B64] whitespace-nowrap">
                                    <Lock className="w-3.5 h-3.5" />
                                    Completa Nivel {level.id - 1}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        </div>

        {/* Desktop / Tablet Progress & Study Aid Sidebar */}
        <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
          {/* Overall Mastery Card */}
          <div className="duo-card p-6 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-extrabold text-[#171E12]">
                Tu avance
              </h2>
              <span className="font-mono text-sm font-bold text-[#2B6C00] tabular-nums">
                {overallPercent}%
              </span>
            </div>

            <div className="w-full h-3.5 rounded-full bg-[#EEF4E8] border border-[#DAE7CC] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#58CC02] transition-all duration-300"
                style={{ width: `${overallPercent}%` }}
              />
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="rounded-2xl bg-[#FFF5D6]/70 border-2 border-[#FF9600]/30 p-3.5">
                <div className="flex items-center gap-1.5 text-xs font-display font-bold text-[#8A4F00]">
                  <Zap className="w-3.5 h-3.5 text-[#FF9600] fill-[#FF9600]" />
                  <span>XP Total</span>
                </div>
                <div className="mt-1 font-mono text-2xl font-bold text-[#171E12] tabular-nums">
                  {progress.xp}
                </div>
              </div>

              <div className="rounded-2xl bg-[#F7F9F5] border-2 border-[#E5E7EB] p-3.5">
                <div className="flex items-center gap-1.5 text-xs font-display font-bold text-[#3F4A36]">
                  <Flame className="w-3.5 h-3.5 text-[#FF9600] fill-[#FF9600]" />
                  <span>Mejor racha</span>
                </div>
                <div className="mt-1 font-mono text-2xl font-bold text-[#171E12] tabular-nums">
                  {progress.bestStreak}
                </div>
              </div>
            </div>

            <div className="pt-3 border-t-2 border-[#F7F9F5] space-y-2.5 text-sm">
              {CURRICULUM.map((unit) => {
                const done = unit.levels.filter(
                  (l) => progress.completedLevels[l.id]?.completed
                ).length;
                const unitDone = done === unit.levels.length;
                return (
                  <div
                    key={unit.id}
                    className="flex items-center justify-between gap-2"
                  >
                    <span className="text-[#3F4A36] font-medium truncate">
                      U{unit.id}. {unit.title}
                    </span>
                    <span
                      className={`font-mono text-xs font-bold tabular-nums shrink-0 ${
                        unitDone ? 'text-[#2B6C00]' : 'text-[#6F7B64]'
                      }`}
                    >
                      {done}/{unit.levels.length}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick Formula Sheet Access Card */}
          <div className="rounded-[20px] bg-[#D2ECFF]/45 border-2 border-[#1CB0F6]/50 border-b-4 p-6 space-y-4">
            <div className="flex items-start gap-3">
              <span className="w-10 h-10 rounded-2xl bg-white text-[#006599] border-2 border-[#1CB0F6]/40 flex items-center justify-center shrink-0">
                <BookOpen className="w-5 h-5" />
              </span>
              <div className="space-y-1">
                <h2 className="font-display text-base font-extrabold text-[#171E12]">
                  Formulario de Corriente Directa
                </h2>
                <p className="text-xs sm:text-sm text-[#3F4A36] leading-relaxed">
                  Consulta Ley de Ohm, potencia, divisores, Kirchhoff y nodos en
                  cualquier momento.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenFormula}
              className="duo-btn-blue w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm cursor-pointer"
            >
              <span>Abrir formulario</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Completion Trophy Banner when all 6 levels done */}
          {allCompleted && (
            <div className="rounded-[20px] bg-[#D7FFB8]/70 border-2 border-[#58CC02] border-b-4 p-6 flex items-start gap-3.5">
              <span className="w-10 h-10 rounded-2xl bg-[#58CC02] text-white flex items-center justify-center shrink-0">
                <Trophy className="w-5 h-5" />
              </span>
              <div className="space-y-1">
                <h3 className="font-display text-base font-extrabold text-[#1E5000]">
                  Ruta completada
                </h3>
                <p className="text-xs sm:text-sm text-[#1E5000]/90 leading-relaxed">
                  Completaste los 6 niveles del curso de Circuitos Eléctricos en CD.
                  Puedes repasar cualquier nivel cuando quieras.
                </p>
              </div>
            </div>
          )}
        </aside>
      </div>
    </main>
  );
};
