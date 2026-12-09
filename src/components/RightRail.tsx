import React, { useState } from 'react';
import {
  Check,
  CheckCircle2,
  Lightbulb,
  RefreshCw,
  Star,
  Target,
} from 'lucide-react';
import { CURRICULUM } from '../data/curriculum';
import { ELECTRICAL_FACTS } from '../data/facts';
import { getObjectivesSummary } from '../domain/progress/objectives';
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

export const RightRail: React.FC<RightRailProps> = ({
  progress,
  onScrollToUnit,
}) => {
  const [factIndex, setFactIndex] = useState(0);

  const {
    totalLevels,
    completedCount,
    maxStars,
    totalStarsEarned,
    objectives,
    completedObjectivesCount,
    allObjectivesDone,
    activeObjective,
    objectivePercent,
  } = getObjectivesSummary(progress);

  const currentFact = ELECTRICAL_FACTS[factIndex];

  return (
    <aside className="hidden lg:block sticky top-[68px] self-start space-y-3.5 max-h-[calc(100vh-84px)] overflow-y-auto pr-0.5">
      <section className="rounded-2xl bg-white border border-stone-200 p-4 space-y-3 shadow-2xs">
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

        <div className="flex items-center gap-3.5">
          <div className="shrink-0">
            <ProgressRing
              completed={completedCount}
              total={totalLevels}
              size={68}
              strokeWidth={7}
              compact
            />
          </div>

          <div className="min-w-0 flex-1 space-y-1.5">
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

        <div className="space-y-0.5 pt-2 border-t border-stone-100">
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
                className="w-full text-left rounded-xl px-2.5 py-1.5 -mx-2.5 hover:bg-stone-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 transition-colors cursor-pointer group"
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

                <div className="mt-1 h-1.5 w-full rounded-full bg-stone-100 overflow-hidden">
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

      <section className="rounded-2xl bg-white border border-stone-200 p-4 space-y-2.5 shadow-2xs">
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

        <div className="space-y-1">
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

      <section className="rounded-2xl bg-white border border-stone-200 p-4 space-y-2 shadow-2xs">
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
