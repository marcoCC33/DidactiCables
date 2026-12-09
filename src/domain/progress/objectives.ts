import { ALL_LEVELS, CURRICULUM } from '../../data/curriculum';
import { UserProgress } from '../../types/circuit';
import { computeStars } from './unlockRules';

export interface ObjectiveItem {
  title: string;
  current: number;
  target: number;
  progressText: string;
  done: boolean;
}

export interface ObjectivesSummary {
  totalLevels: number;
  completedCount: number;
  maxStars: number;
  totalStarsEarned: number;
  objectives: ObjectiveItem[];
  completedObjectivesCount: number;
  allObjectivesDone: boolean;
  activeObjective: ObjectiveItem;
  objectivePercent: number;
}

export function getObjectivesSummary(progress: UserProgress): ObjectivesSummary {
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

  const u1Done = CURRICULUM[0].levels.filter(
    (l) => progress.completedLevels[l.id]?.completed
  ).length;
  const u2Done = CURRICULUM[1].levels.filter(
    (l) => progress.completedLevels[l.id]?.completed
  ).length;

  const objectives: ObjectiveItem[] = [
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
  const activeObjective: ObjectiveItem = allObjectivesDone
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

  return {
    totalLevels,
    completedCount,
    maxStars,
    totalStarsEarned,
    objectives,
    completedObjectivesCount,
    allObjectivesDone,
    activeObjective,
    objectivePercent,
  };
}
