import React, { useState } from 'react';
import {
  Award,
  Check,
  CheckCircle2,
  Lightbulb,
  Pencil,
  RefreshCw,
  Star,
  Target,
} from 'lucide-react';
import { ALL_LEVELS } from '../data/curriculum';
import { ELECTRICAL_FACTS } from '../data/facts';
import { getObjectivesSummary } from '../domain/progress/objectives';
import { sanitizeStudentName } from '../domain/progress/sanitizer';
import { computeStars } from '../domain/progress/unlockRules';
import { UserProgress } from '../types/circuit';
import { Mascota } from '../components/Mascota';
import { MathText } from '../components/MathText';
import { ProgressRing } from '../components/ProgressRing';

interface ProfilePageProps {
  progress: UserProgress;
  onUpdateName: (name: string) => void;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({
  progress,
  onUpdateName,
}) => {
  const [editingName, setEditingName] = useState(false);
  const [draftName, setDraftName] = useState(progress.studentName ?? '');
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

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = sanitizeStudentName(draftName).trim();
    if (cleaned) {
      onUpdateName(cleaned);
    }
    setEditingName(false);
  };

  return (
    <div className="space-y-6 pb-24 lg:pb-12">
      <header className="flex items-center justify-between gap-4">
        <div className="space-y-1 flex-1 min-w-0">
          <div className="flex items-center gap-2 font-display text-xs font-extrabold uppercase tracking-wider text-emerald-700">
            <Award className="w-4 h-4 shrink-0" />
            <span>Tu perfil</span>
          </div>
          {editingName ? (
            <form onSubmit={handleSaveName} className="flex items-center gap-2 pt-1 w-full">
              <input
                type="text"
                maxLength={32}
                autoFocus
                value={draftName}
                onChange={(e) => setDraftName(sanitizeStudentName(e.target.value))}
                className="flex-1 min-w-0 w-full rounded-xl border-2 border-emerald-400 bg-white px-3 py-1.5 font-display text-base sm:text-lg font-extrabold text-slate-900 focus:outline-none"
              />
              <button
                type="submit"
                className="duo-btn-green px-3.5 py-2 text-xs inline-flex items-center gap-1 shrink-0 cursor-pointer"
              >
                <Check className="w-4 h-4" />
                <span>Guardar</span>
              </button>
            </form>
          ) : (
            <div className="flex items-center gap-2.5">
              <h1 className="font-display text-2xl font-black text-slate-900 truncate">
                {progress.studentName || 'Perfil de aprendizaje'}
              </h1>
              <button
                type="button"
                onClick={() => {
                  setDraftName(progress.studentName ?? '');
                  setEditingName(true);
                }}
                aria-label="Cambiar nombre"
                title="Cambiar nombre"
                className="w-8 h-8 rounded-xl hover:bg-stone-200/70 text-slate-500 hover:text-slate-800 flex items-center justify-center transition-colors shrink-0 cursor-pointer"
              >
                <Pencil className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {!editingName && <Mascota pose="bienvenida" size="sm" />}
      </header>

      <section className="rounded-2xl bg-white border border-stone-200 p-6 flex flex-col sm:flex-row items-center gap-6">
        <ProgressRing completed={completedCount} total={totalLevels} size={132} />

        <div className="flex-1 w-full grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-amber-50/70 border border-amber-200/80 p-3.5">
            <span className="font-display text-xs font-bold text-amber-800 block">
              Estrellas
            </span>
            <span className="mt-1 inline-flex items-center gap-1.5 font-mono text-2xl font-bold text-slate-900 tabular-nums">
              <span>
                {totalStarsEarned}/{maxStars}
              </span>
              <Star className="w-5 h-5 text-amber-500 fill-amber-400 shrink-0" />
            </span>
          </div>

          <div className="rounded-2xl bg-orange-50/70 border border-orange-200/80 p-3.5">
            <span className="font-display text-xs font-bold text-orange-800 block">
              Mejor racha
            </span>
            <span className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums block">
              {progress.bestStreak}
            </span>
          </div>
        </div>
      </section>

      <section className="rounded-2xl bg-white border border-stone-200 p-5 space-y-4">
        <h2 className="font-display text-base font-extrabold text-slate-900">
          Detalle por nivel
        </h2>

        <div className="divide-y divide-stone-100">
          {ALL_LEVELS.map((lvl) => {
            const c = progress.completedLevels[lvl.id];
            const done = Boolean(c?.completed);
            const stars = done && c ? computeStars(c.bestScore) : 0;
            return (
              <div
                key={lvl.id}
                className="py-3 flex items-center justify-between gap-3 text-sm"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  {done ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  ) : (
                    <span className="w-4 h-4 rounded-full border-2 border-stone-300 shrink-0" />
                  )}
                  <span className="font-medium text-slate-800 truncate">
                    Nivel {lvl.id}: {lvl.title}
                  </span>
                </div>

                {done && c ? (
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="inline-flex items-center gap-0.5">
                      {[1, 2, 3].map((n) => (
                        <Star
                          key={n}
                          className={`w-3.5 h-3.5 ${
                            n <= stars
                              ? 'text-amber-400 fill-amber-400'
                              : 'text-stone-200 fill-stone-200'
                          }`}
                        />
                      ))}
                    </span>
                    <span className="font-mono text-xs font-bold text-emerald-700 tabular-nums w-10 text-right">
                      {c.bestScore}%
                    </span>
                  </div>
                ) : (
                  <span className="text-xs text-slate-400 font-medium shrink-0">
                    Pendiente
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <div className="lg:hidden space-y-4">
        <section className="rounded-2xl bg-white border border-stone-200 p-5 space-y-3">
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

          <div className="space-y-1.5">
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
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-display font-bold text-slate-500 hover:text-slate-800 hover:bg-stone-100 transition-colors cursor-pointer"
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
      </div>
    </div>
  );
};
