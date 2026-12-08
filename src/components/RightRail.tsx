import React, { useState } from 'react';
import {
  Check,
  CheckCircle2,
  Lightbulb,
  RefreshCw,
  Star,
  Target,
} from 'lucide-react';
import { ALL_LEVELS, CURRICULUM } from '../data/curriculum';
import { UserProgress } from '../types/circuit';
import { MathText } from './MathText';
import { ProgressRing } from './ProgressRing';

interface RightRailProps {
  progress: UserProgress;
  onScrollToUnit: (unitId: number) => void;
}

const UNIT_BAR = {
  green: 'bg-emerald-500',
  blue: 'bg-sky-500',
  purple: 'bg-violet-500',
} as const;

const UNIT_DOT = {
  green: 'bg-emerald-500',
  blue: 'bg-sky-500',
  purple: 'bg-violet-500',
} as const;

function computeStars(bestScore: number): 0 | 1 | 2 | 3 {
  if (bestScore >= 100) return 3;
  if (bestScore >= 75) return 2;
  if (bestScore > 0) return 1;
  return 1;
}

const ELECTRICAL_FACTS = [
  {
    title: '¿Quién fue Georg Simon Ohm?',
    body: 'En 1827, este físico alemán publicó su famosa ley V = I·R usando pilas rudimentarias e hilos de cobre; al principio casi nadie le creyó y pasó años sin reconocimiento.',
  },
  {
    title: '¿Por qué se llama amperio?',
    body: 'La unidad de corriente (A) honra al francés André-Marie Ampère, pionero del electromagnetismo que describió cómo interactúan dos cables con corriente.',
  },
  {
    title: 'El origen del voltio',
    body: 'Debe su nombre al italiano Alessandro Volta, quien inventó en 1800 la primera pila eléctrica capaz de producir una corriente directa continua.',
  },
  {
    title: 'Sentido convencional vs. electrones',
    body: 'Benjamin Franklin asumió que la carga fluía de (+) a (−) antes de que se descubriera el electrón. Aunque los electrones viajan al revés, la convención sigue usándose en todos los diagramas.',
  },
  {
    title: 'Kirchhoff a los 21 años',
    body: 'Gustav Kirchhoff formuló sus leyes de corrientes y voltajes en 1845 cuando todavía era estudiante universitario de apenas 21 años.',
  },
  {
    title: '¿Por qué vatios (W)?',
    body: 'El vatio honra a James Watt, el ingeniero escocés que perfeccionó la máquina de vapor e introdujo la idea de medir cuánta energía se transforma por segundo.',
  },
];

export const RightRail: React.FC<RightRailProps> = ({
  progress,
  onScrollToUnit,
}) => {
  const [factIndex, setFactIndex] = useState(0);

  const totalLevels = ALL_LEVELS.length;
  const maxStars = totalLevels * 3;

  const completedCount = ALL_LEVELS.filter(
    (lvl) => progress.completedLevels[lvl.id]?.completed
  ).length;

  const totalStarsEarned = ALL_LEVELS.reduce((sum, lvl) => {
    const comp = progress.completedLevels[lvl.id];
    if (!comp?.completed) return sum;
    return sum + computeStars(comp.bestScore);
  }, 0);

  // Progressive objectives chain (advances automatically without depending on the day)
  const u1Done = CURRICULUM[0].levels.filter(
    (l) => progress.completedLevels[l.id]?.completed
  ).length;
  const u2Done = CURRICULUM[1].levels.filter(
    (l) => progress.completedLevels[l.id]?.completed
  ).length;

  const objectives = [
    {
      title: 'Completa tu primer nivel',
      current: Math.min(completedCount, 1),
      target: 1,
      progressText: `${Math.min(completedCount, 1)} / 1 nivel`,
      done: completedCount >= 1,
    },
    {
      title: 'Logra una racha de 4 aciertos seguidos',
      current: Math.min(Math.max(progress.currentStreak, progress.bestStreak), 4),
      target: 4,
      progressText: `${Math.min(Math.max(progress.currentStreak, progress.bestStreak), 4)} / 4 aciertos`,
      done: progress.bestStreak >= 4 || progress.currentStreak >= 4,
    },
    {
      title: 'Completa la Unidad 1: Fundamentos',
      current: u1Done,
      target: CURRICULUM[0].levels.length,
      progressText: `${u1Done} / ${CURRICULUM[0].levels.length} niveles`,
      done: u1Done >= CURRICULUM[0].levels.length,
    },
    {
      title: 'Completa la Unidad 2: Asociaciones y Divisores',
      current: u2Done,
      target: CURRICULUM[1].levels.length,
      progressText: `${u2Done} / ${CURRICULUM[1].levels.length} niveles`,
      done: u2Done >= CURRICULUM[1].levels.length,
    },
    {
      title: 'Completa los 6 niveles del curso',
      current: completedCount,
      target: totalLevels,
      progressText: `${completedCount} / ${totalLevels} niveles`,
      done: completedCount >= totalLevels,
    },
    {
      title: 'Consigue las 18 estrellas del curso',
      current: totalStarsEarned,
      target: maxStars,
      progressText: `${totalStarsEarned} / ${maxStars} ★`,
      done: totalStarsEarned >= maxStars,
    },
  ];

  const completedObjectivesCount = objectives.filter((o) => o.done).length;
  const activeObjectiveIndex = objectives.findIndex((o) => !o.done);
  const allObjectivesDone = activeObjectiveIndex === -1;
  const activeObjective = allObjectivesDone
    ? {
        title: '¡Completaste todos los objetivos del curso!',
        current: objectives.length,
        target: objectives.length,
        progressText: `${objectives.length} / ${objectives.length} objetivos`,
        done: true,
      }
    : objectives[activeObjectiveIndex];

  const objectivePercent = Math.min(
    100,
    Math.round((activeObjective.current / activeObjective.target) * 100)
  );

  const currentFact = ELECTRICAL_FACTS[factIndex];

  return (
    <aside className="hidden lg:block sticky top-[76px] self-start space-y-5">
      {/* Compact Progress Card with Clickable Units & Quick CTA */}
      <section className="rounded-2xl bg-white border border-stone-200 p-5 space-y-4 shadow-2xs">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display text-sm font-extrabold text-slate-900">
            Tu progreso
          </h2>
          {progress.studentName && (
            <span className="text-xs font-display font-bold text-slate-500 truncate max-w-[140px]">
              Hola, {progress.studentName}
            </span>
          )}
        </div>

        {/* Compact horizontal summary: small ring + 2 clear metrics */}
        <div className="flex items-center gap-4">
          <div className="shrink-0">
            <ProgressRing
              completed={completedCount}
              total={totalLevels}
              size={72}
              strokeWidth={7}
              compact
            />
          </div>

          <div className="min-w-0 flex-1 space-y-2">
            <div>
              <span className="block text-[11px] font-semibold text-slate-500">
                Niveles completados
              </span>
              <span className="font-display text-sm font-extrabold text-slate-900 tabular-nums">
                {completedCount} / {totalLevels} niveles
              </span>
            </div>

            <div>
              <span className="block text-[11px] font-semibold text-slate-500">
                Estrellas obtenidas
              </span>
              <span className="inline-flex items-center gap-1 font-display text-sm font-extrabold text-slate-900 tabular-nums">
                <span>
                  {totalStarsEarned} / {maxStars}
                </span>
                <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-400 shrink-0" />
              </span>
            </div>
          </div>
        </div>

        {/* Clickable unit rows with thin progress bars */}
        <div className="space-y-1 pt-2 border-t border-stone-100">
          {CURRICULUM.map((unit) => {
            const done = unit.levels.filter(
              (l) => progress.completedLevels[l.id]?.completed
            ).length;
            const unitPercent = Math.round((done / unit.levels.length) * 100);
            const unitComplete = done === unit.levels.length;

            return (
              <button
                key={unit.id}
                type="button"
                onClick={() => onScrollToUnit(unit.id)}
                className="w-full text-left rounded-xl px-2.5 py-2 -mx-2.5 hover:bg-stone-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 transition-colors cursor-pointer group"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="flex items-center gap-2 text-slate-700 group-hover:text-slate-950 font-semibold truncate">
                    <span
                      aria-hidden="true"
                      className={`w-2 h-2 rounded-full shrink-0 ${UNIT_DOT[unit.accentColor]}`}
                    />
                    <span className="truncate">
                      U{unit.id}. {unit.title}
                    </span>
                  </span>
                  <span
                    className={`font-display text-xs font-extrabold tabular-nums shrink-0 ${
                      unitComplete ? 'text-emerald-700' : 'text-slate-500'
                    }`}
                  >
                    {done}/{unit.levels.length}
                  </span>
                </div>

                <div className="mt-1.5 h-1.5 w-full rounded-full bg-stone-100 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${UNIT_BAR[unit.accentColor]}`}
                    style={{ width: `${unitPercent}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Progressive Objectives Card */}
      <section className="rounded-2xl bg-white border border-stone-200 p-5 space-y-3 shadow-2xs">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            {allObjectivesDone ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            ) : (
              <Target className="w-4 h-4 text-amber-500 shrink-0" />
            )}
            <h2 className="font-display text-sm font-extrabold text-slate-900 truncate">
              Objetivos
            </h2>
          </div>

          <span
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border font-display text-[11px] font-extrabold shrink-0 tabular-nums ${
              allObjectivesDone
                ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                : 'bg-amber-50 border-amber-200 text-amber-800'
            }`}
          >
            {allObjectivesDone && <Check className="w-3 h-3" strokeWidth={3} />}
            <span>
              {allObjectivesDone
                ? 'Completados'
                : `${completedObjectivesCount + 1} / ${objectives.length}`}
            </span>
          </span>
        </div>

        <p className="text-sm font-medium text-slate-800 leading-snug">
          {activeObjective.title}
        </p>

        <div className="space-y-1.5 pt-0.5">
          <div className="h-2 w-full rounded-full bg-stone-100 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                allObjectivesDone ? 'bg-emerald-500' : 'bg-amber-500'
              }`}
              style={{ width: `${objectivePercent}%` }}
            />
          </div>
          <div className="flex justify-end">
            <span
              className={`font-display text-xs font-extrabold tabular-nums ${
                allObjectivesDone ? 'text-emerald-700' : 'text-amber-700'
              }`}
            >
              {activeObjective.progressText}
            </span>
          </div>
        </div>
      </section>

      {/* Did you know? Lightweight curiosity card */}
      <section className="rounded-2xl bg-white border border-stone-200 p-5 space-y-2.5 shadow-2xs">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-sky-500" />
            <h2 className="font-display text-sm font-extrabold text-slate-900">
              ¿Sabías que…?
            </h2>
          </div>

          <button
            type="button"
            onClick={() =>
              setFactIndex((prev) => (prev + 1) % ELECTRICAL_FACTS.length)
            }
            aria-label="Ver otro dato curioso"
            title="Otro dato"
            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-display font-bold text-slate-500 hover:text-slate-800 hover:bg-stone-100 transition-colors cursor-pointer"
          >
            <RefreshCw className="w-3 h-3" />
            <span>Otro</span>
          </button>
        </div>

        <p className="font-display text-xs font-extrabold text-slate-800">
          {currentFact.title}
        </p>
        <p className="text-xs text-slate-600 leading-relaxed">
          <MathText text={currentFact.body} />
        </p>
      </section>
    </aside>
  );
};
