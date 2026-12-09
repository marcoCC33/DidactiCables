import React from 'react';
import { Flame, Lock, Network, Sparkles, Split, Trophy, Zap } from 'lucide-react';
import { ALL_LEVELS, CURRICULUM } from '../data/curriculum';
import { UserProgress } from '../types/circuit';

interface AchievementsPageProps {
  progress: UserProgress;
}

export const AchievementsPage: React.FC<AchievementsPageProps> = ({ progress }) => {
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
