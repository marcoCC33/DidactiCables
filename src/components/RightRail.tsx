import React, { useState } from 'react';
import { CheckCircle2, Circle, Lightbulb, RefreshCw, Target } from 'lucide-react';
import { ALL_LEVELS, CURRICULUM } from '../data/curriculum';
import { UserProgress } from '../types/circuit';
import { MathText } from './MathText';
import { ProgressRing } from './ProgressRing';

interface RightRailProps {
  progress: UserProgress;
}

const UNIT_DOT = {
  green: 'bg-emerald-500',
  blue: 'bg-sky-500',
  purple: 'bg-violet-500',
} as const;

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

export const RightRail: React.FC<RightRailProps> = ({ progress }) => {
  const [factIndex, setFactIndex] = useState(0);

  const completedCount = ALL_LEVELS.filter(
    (lvl) => progress.completedLevels[lvl.id]?.completed
  ).length;

  const missionDone =
    completedCount === 0
      ? false
      : completedCount < ALL_LEVELS.length
        ? progress.currentStreak >= 4
        : true;

  const missionTitle =
    completedCount === 0
      ? 'Completa tu primer nivel (+40 XP)'
      : completedCount < ALL_LEVELS.length
        ? 'Logra una racha de 4 aciertos seguidos'
        : '¡Completaste todos los niveles del curso!';

  const missionProgressText =
    completedCount === 0
      ? '0 / 1 nivel'
      : completedCount < ALL_LEVELS.length
        ? `${Math.min(progress.currentStreak, 4)} / 4 aciertos`
        : '6 / 6 niveles';

  const currentFact = ELECTRICAL_FACTS[factIndex];

  return (
    <aside className="hidden lg:block sticky top-[76px] self-start space-y-5">
      {/* Progress Ring + 3 Unit Rows */}
      <section className="rounded-2xl bg-white border border-stone-200 p-5 space-y-5">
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

        <div className="flex justify-center">
          <ProgressRing completed={completedCount} total={ALL_LEVELS.length} />
        </div>

        <div className="space-y-2.5 pt-1 border-t border-stone-100">
          {CURRICULUM.map((unit) => {
            const done = unit.levels.filter(
              (l) => progress.completedLevels[l.id]?.completed
            ).length;
            const unitComplete = done === unit.levels.length;
            return (
              <div
                key={unit.id}
                className="flex items-center justify-between gap-2 text-xs sm:text-sm"
              >
                <span className="flex items-center gap-2 text-slate-700 font-medium truncate">
                  <span
                    aria-hidden="true"
                    className={`w-2.5 h-2.5 rounded-full shrink-0 ${UNIT_DOT[unit.accentColor]}`}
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
            );
          })}
        </div>
      </section>

      {/* Today's Mission */}
      <section className="rounded-2xl bg-white border border-stone-200 p-5 space-y-3">
        <div className="flex items-center gap-2">
          <Target className="w-4 h-4 text-amber-500" />
          <h2 className="font-display text-sm font-extrabold text-slate-900">
            Misión de hoy
          </h2>
        </div>

        <div className="flex items-start gap-2.5">
          {missionDone ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          ) : (
            <Circle className="w-5 h-5 text-stone-300 shrink-0 mt-0.5" />
          )}
          <div className="space-y-1">
            <p className="text-sm font-medium text-slate-800 leading-snug">
              {missionTitle}
            </p>
            <span className="font-display text-xs font-extrabold text-amber-700 tabular-nums">
              {missionProgressText}
            </span>
          </div>
        </div>
      </section>

      {/* Did you know? Lightweight curiosity card */}
      <section className="rounded-2xl bg-white border border-stone-200 p-5 space-y-2.5">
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
