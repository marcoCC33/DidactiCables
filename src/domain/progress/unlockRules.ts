import { CURRICULUM } from '../../data/curriculum';
import { Unit, UserProgress } from '../../types/circuit';

export function isLevelUnlocked(
  levelId: number,
  progress: UserProgress,
  units: Unit[] = CURRICULUM
): boolean {
  if (progress.teacherUnlockAll) return true;
  if (levelId <= 1) return true;
  if (progress.completedLevels[levelId - 1]?.completed) return true;

  const targetUnit = units.find((u) => u.levels.some((l) => l.id === levelId));
  if (!targetUnit) return false;

  const unlockedUnits = progress.unlockedByExamUnits ?? [];
  if (unlockedUnits.length === 0) return false;

  const maxExamUnitId = Math.max(...unlockedUnits);
  if (targetUnit.id < maxExamUnitId) return true;
  if (targetUnit.id === maxExamUnitId && targetUnit.levels[0]?.id === levelId) {
    return true;
  }

  return false;
}

export function canTakeUnitSkipExam(
  unitId: number,
  progress: UserProgress,
  units: Unit[] = CURRICULUM
): boolean {
  if (unitId <= 1 || progress.teacherUnlockAll) return false;
  const targetUnit = units.find((u) => u.id === unitId);
  const firstLevel = targetUnit?.levels[0];
  if (!firstLevel) return false;
  return !isLevelUnlocked(firstLevel.id, progress, units);
}

export function computeStars(bestScore: number): 0 | 1 | 2 | 3 {
  if (bestScore >= 100) return 3;
  if (bestScore >= 75) return 2;
  if (bestScore > 0) return 1;
  return 0;
}
