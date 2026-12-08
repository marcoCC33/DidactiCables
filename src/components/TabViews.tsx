import React, { useState } from 'react';
import {
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  Circle,
  Flame,
  Lightbulb,
  Lock,
  Network,
  Pencil,
  RefreshCw,
  Sparkles,
  Split,
  Star,
  Target,
  Trophy,
  Zap,
} from 'lucide-react';
import { ALL_LEVELS, CURRICULUM } from '../data/curriculum';
import { UserProgress } from '../types/circuit';
import { sanitizeStudentName } from '../utils/storage';
import { Formula, FormulaList, LabeledFormulaList } from './Formula';
import { Mascota } from './Mascota';
import { MathText } from './MathText';
import { ProgressRing } from './ProgressRing';

const UNIT_BADGE = {
  green: 'bg-emerald-600 text-white',
  blue: 'bg-sky-600 text-white',
  purple: 'bg-violet-600 text-white',
} as const;

const UNIT_BORDER = {
  green: 'border-emerald-200 bg-emerald-50/40',
  blue: 'border-sky-200 bg-sky-50/40',
  purple: 'border-violet-200 bg-violet-50/40',
} as const;

export const FormulasView: React.FC = () => {
  return (
    <div className="space-y-6 pb-24 lg:pb-12">
      <header className="flex items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 font-display text-xs font-extrabold uppercase tracking-wider text-emerald-700">
            <BookOpen className="w-4 h-4" />
            <span>Referencia rápida</span>
          </div>
          <h1 className="font-display text-2xl font-black text-slate-900">
            Formulario de Corriente Directa
          </h1>
          <p className="text-sm text-slate-600">
            Todas las ecuaciones esenciales organizadas por unidad.
          </p>
        </div>

        <Mascota pose="maestro" size="sm" />
      </header>

      <div className="space-y-6">
        {CURRICULUM.map((unit) => (
          <section key={unit.id} className="space-y-3">
            <div className="flex items-center gap-2.5">
              <span
                className={`px-2.5 py-0.5 rounded-full font-display text-[11px] font-extrabold uppercase tracking-wider ${UNIT_BADGE[unit.accentColor]}`}
              >
                Unidad {unit.id}
              </span>
              <h2 className="font-display text-base font-extrabold text-slate-900">
                {unit.title}
              </h2>
            </div>

            <div className="space-y-3">
              {unit.levels.map((lvl) =>
                lvl.theory.formulas.map((f, idx) => (
                  <div
                    key={`${lvl.id}-${idx}`}
                    className={`w-full rounded-2xl border p-4 sm:p-5 bg-white min-w-0 ${UNIT_BORDER[unit.accentColor]}`}
                  >
                    {f.steps && f.steps.length > 0 ? (
                      <div className="space-y-2.5">
                        <div className="font-display text-base font-extrabold text-[#006599]">
                          {f.label}
                        </div>
                        <ol className="space-y-2 text-sm text-slate-700 leading-relaxed">
                          {f.steps.map((step, sIdx) => (
                            <li key={sIdx} className="flex items-start gap-2.5">
                              <span className="w-6 h-6 rounded-full bg-[#D2ECFF]/70 border border-[#1CB0F6]/50 text-[#006599] font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                                {sIdx + 1}
                              </span>
                              <span className="min-w-0">
                                <MathText text={step} />
                              </span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    ) : f.labeledFormulas && f.labeledFormulas.length > 0 ? (
                      <div className="space-y-3">
                        <div className="font-display text-base font-extrabold text-slate-900">
                          <MathText text={f.label} />
                        </div>
                        <LabeledFormulaList
                          items={f.labeledFormulas}
                          colorClassName="text-[#006599]"
                        />
                        {f.keyRule && (
                          <div className="rounded-xl bg-sky-50 border border-sky-200 px-3.5 py-2.5 flex items-center gap-2 text-xs sm:text-sm font-medium text-sky-900">
                            <Zap className="w-4 h-4 text-sky-600 shrink-0" />
                            <span>
                              <MathText text={f.keyRule} />
                            </span>
                          </div>
                        )}
                      </div>
                    ) : (
                      <>
                        {f.texList && f.texList.length > 0 ? (
                          <FormulaList formulas={f.texList} colorClassName="text-[#006599]" />
                        ) : (
                          <Formula
                            tex={f.expression}
                            size="md"
                            displayMode
                            className="text-[#006599]"
                          />
                        )}
                        <div className="mt-2 font-display text-sm font-extrabold text-slate-800">
                          <MathText text={f.label} />
                        </div>
                      </>
                    )}
                  </div>
                ))
              )}
            </div>
          </section>
        ))}

        <section className="space-y-3">
          <div className="flex items-center gap-2.5">
            <span className="px-2.5 py-0.5 rounded-full font-display text-[11px] font-extrabold uppercase tracking-wider bg-stone-100 text-slate-700">
              Referencia
            </span>
            <h2 className="font-display text-base font-extrabold text-slate-900">
              Unidades de medida y conversión
            </h2>
          </div>

          <div className="rounded-2xl bg-white border border-stone-200 p-4 sm:p-5 space-y-2">
            <div className="font-display text-xs font-extrabold uppercase tracking-wider text-slate-500">
              Unidades del Sistema Internacional
            </div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm sm:text-base text-slate-800">
              <Formula tex="V\;(\text{Voltios})" size="sm" />
              <span className="text-slate-400">·</span>
              <Formula tex="I\;(\text{Amperios, A})" size="sm" />
              <span className="text-slate-400">·</span>
              <Formula tex="R\;(\text{Ohmios, }\Omega)" size="sm" />
              <span className="text-slate-400">·</span>
              <Formula tex="P\;(\text{Vatios, W})" size="sm" />
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-stone-200 p-4 sm:p-5 space-y-3">
            <div className="font-display text-xs font-extrabold uppercase tracking-wider text-slate-500">
              Conversión rápida a unidades base
            </div>
            <div className="overflow-x-auto rounded-xl border border-stone-200 bg-white">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="bg-stone-50 border-b border-stone-200">
                    <th className="px-3.5 py-2.5 font-display font-extrabold text-slate-900 whitespace-nowrap">
                      Prefijo
                    </th>
                    <th className="px-3.5 py-2.5 font-display font-extrabold text-slate-900">
                      Para pasar a unidad base
                    </th>
                    <th className="px-3.5 py-2.5 font-display font-extrabold text-slate-900 whitespace-nowrap">
                      Ejemplo
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 text-slate-700">
                  <tr>
                    <td className="px-3.5 py-2.5 font-semibold text-slate-900 whitespace-nowrap">
                      k (kilo)
                    </td>
                    <td className="px-3.5 py-2.5">Multiplica por 1,000</td>
                    <td className="px-3.5 py-2.5 whitespace-nowrap">
                      <MathText text="2 kΩ = 2,000 Ω" />
                    </td>
                  </tr>
                  <tr>
                    <td className="px-3.5 py-2.5 font-semibold text-slate-900 whitespace-nowrap">
                      m (mili)
                    </td>
                    <td className="px-3.5 py-2.5">Divide entre 1,000</td>
                    <td className="px-3.5 py-2.5 whitespace-nowrap">
                      <MathText text="500 mA = 0.5 A" />
                    </td>
                  </tr>
                  <tr>
                    <td className="px-3.5 py-2.5 font-semibold text-slate-900 whitespace-nowrap">
                      µ (micro)
                    </td>
                    <td className="px-3.5 py-2.5">Divide entre 1,000,000</td>
                    <td className="px-3.5 py-2.5 whitespace-nowrap">
                      <MathText text="500 µA = 0.0005 A" />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

interface ProgressViewProps {
  progress: UserProgress;
}

export const AchievementsView: React.FC<ProgressViewProps> = ({ progress }) => {
  const completedCount = ALL_LEVELS.filter(
    (l) => progress.completedLevels[l.id]?.completed
  ).length;
  const perfectLevelsCount = Object.values(progress.completedLevels).filter(
    (c) => c.completed && c.bestScore === 100
  ).length;

  const isUnitDone = (unitId: number) => {
    const unit = CURRICULUM.find((u) => u.id === unitId);
    return Boolean(
      unit && unit.levels.every((l) => progress.completedLevels[l.id]?.completed)
    );
  };

  const achievements = [
    {
      id: 'first-level',
      title: 'Primer circuito cerrado',
      description: 'Completa tu primer nivel del curso.',
      unlocked: completedCount >= 1,
      progressText: `${Math.min(completedCount, 1)}/1`,
      icon: Zap,
      color: 'bg-emerald-100 text-emerald-700',
    },
    {
      id: 'streak-4',
      title: 'Corriente continua',
      description: 'Alcanza una racha de 4 aciertos seguidos.',
      unlocked: progress.bestStreak >= 4,
      progressText: `${Math.min(progress.bestStreak, 4)}/4`,
      icon: Flame,
      color: 'bg-orange-100 text-orange-700',
    },
    {
      id: 'perfect-score',
      title: 'Cálculo exacto',
      description: 'Obtén 100% de aciertos en cualquier nivel.',
      unlocked: perfectLevelsCount >= 1,
      progressText: `${Math.min(perfectLevelsCount, 1)}/1`,
      icon: Sparkles,
      color: 'bg-amber-100 text-amber-700',
    },
    {
      id: 'unit-1',
      title: 'Dominio de Fundamentos',
      description: 'Completa los 2 niveles de la Unidad 1.',
      unlocked: isUnitDone(1),
      progressText: `${CURRICULUM[0].levels.filter((l) => progress.completedLevels[l.id]?.completed).length}/2`,
      icon: Zap,
      color: 'bg-emerald-100 text-emerald-700',
    },
    {
      id: 'unit-2',
      title: 'Maestro de Divisores',
      description: 'Completa los 2 niveles de la Unidad 2.',
      unlocked: isUnitDone(2),
      progressText: `${CURRICULUM[1].levels.filter((l) => progress.completedLevels[l.id]?.completed).length}/2`,
      icon: Split,
      color: 'bg-sky-100 text-sky-700',
    },
    {
      id: 'unit-3',
      title: 'Dominio de Circuitos',
      description: 'Completa los 2 niveles de la Unidad 3.',
      unlocked: isUnitDone(3),
      progressText: `${CURRICULUM[2].levels.filter((l) => progress.completedLevels[l.id]?.completed).length}/2`,
      icon: Network,
      color: 'bg-violet-100 text-violet-700',
    },
    {
      id: 'all-levels',
      title: 'Curso completado',
      description: 'Completa los 6 niveles de DidactiCables.',
      unlocked: completedCount === ALL_LEVELS.length,
      progressText: `${completedCount}/${ALL_LEVELS.length}`,
      icon: Trophy,
      color: 'bg-amber-100 text-amber-700',
    },
  ];

  const unlockedCount = achievements.filter((a) => a.unlocked).length;

  return (
    <div className="space-y-6 pb-24 lg:pb-12">
      <header className="space-y-1">
        <div className="flex items-center gap-2 font-display text-xs font-extrabold uppercase tracking-wider text-amber-600">
          <Trophy className="w-4 h-4" />
          <span>
            {unlockedCount}/{achievements.length} desbloqueados
          </span>
        </div>
        <h1 className="font-display text-2xl font-black text-slate-900">
          Logros y medallas
        </h1>
        <p className="text-sm text-slate-600">
          Supera niveles, mantén tu racha y demuestra precisión en tus cálculos.
        </p>
      </header>

      <div className="space-y-3">
        {achievements.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.id}
              className={`rounded-2xl border p-4 flex items-center gap-4 transition-colors ${
                item.unlocked
                  ? 'bg-white border-stone-200'
                  : 'bg-stone-100/70 border-stone-200/80 opacity-75'
              }`}
            >
              <span
                className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                  item.unlocked ? item.color : 'bg-stone-200 text-slate-400'
                }`}
              >
                {item.unlocked ? (
                  <Icon className="w-6 h-6" />
                ) : (
                  <Lock className="w-5 h-5" />
                )}
              </span>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-sm sm:text-base font-extrabold text-slate-900 truncate">
                    {item.title}
                  </h2>
                  <span
                    className={`font-mono text-xs font-bold tabular-nums shrink-0 ${
                      item.unlocked ? 'text-emerald-700' : 'text-slate-500'
                    }`}
                  >
                    {item.unlocked ? 'Logrado' : item.progressText}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

interface ProfileViewProps {
  progress: UserProgress;
  onUpdateName: (name: string) => void;
}

const MOBILE_FACTS = [
  {
    title: '¿Quién fue Georg Simon Ohm?',
    body: 'En 1827, este físico alemán publicó su famosa ley V = I·R usando pilas rudimentarias e hilos de cobre; al principio casi nadie le creyó.',
  },
  {
    title: '¿Por qué se llama amperio?',
    body: 'La unidad de corriente (A) honra a André-Marie Ampère, pionero del electromagnetismo que describió cómo interactúan dos cables con corriente.',
  },
  {
    title: 'El origen del voltio',
    body: 'Debe su nombre a Alessandro Volta, quien inventó en 1800 la primera pila eléctrica capaz de producir una corriente directa continua.',
  },
  {
    title: 'Kirchhoff a los 21 años',
    body: 'Gustav Kirchhoff formuló sus leyes de corrientes y voltajes en 1845 cuando todavía era estudiante universitario de 21 años.',
  },
];

export const ProfileView: React.FC<ProfileViewProps> = ({
  progress,
  onUpdateName,
}) => {
  const [editingName, setEditingName] = useState(false);
  const [draftName, setDraftName] = useState(progress.studentName ?? '');
  const [factIndex, setFactIndex] = useState(0);

  const completedCount = ALL_LEVELS.filter(
    (l) => progress.completedLevels[l.id]?.completed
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
  const currentFact = MOBILE_FACTS[factIndex];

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
            <span>Tu avance guardado en este navegador</span>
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

      {/* Progress Ring + Key Metrics */}
      <section className="rounded-2xl bg-white border border-stone-200 p-6 flex flex-col sm:flex-row items-center gap-6">
        <ProgressRing completed={completedCount} total={ALL_LEVELS.length} size={132} />

        <div className="flex-1 w-full grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-amber-50/70 border border-amber-200/80 p-3.5">
            <span className="font-display text-xs font-bold text-amber-800 block">
              XP totales
            </span>
            <span className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums block">
              {progress.xp}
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

      {/* Detailed per-level progress */}
      <section className="rounded-2xl bg-white border border-stone-200 p-5 space-y-4">
        <h2 className="font-display text-base font-extrabold text-slate-900">
          Detalle por nivel
        </h2>

        <div className="divide-y divide-stone-100">
          {ALL_LEVELS.map((lvl) => {
            const c = progress.completedLevels[lvl.id];
            const done = Boolean(c?.completed);
            const stars = !done
              ? 0
              : c.bestScore >= 100
                ? 3
                : c.bestScore >= 75
                  ? 2
                  : 1;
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

      {/* Mobile-only Mission & Fun Fact (shown in RightRail on lg+) */}
      <div className="lg:hidden space-y-4">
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
                setFactIndex((prev) => (prev + 1) % MOBILE_FACTS.length)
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
