import { CURRICULUM } from '../../data/curriculum';
import { Exercise, Unit } from '../../types/circuit';

export function buildUnitSkipExamQuestions(
  targetUnitId: number,
  units: Unit[] = CURRICULUM
): Exercise[] {
  const priorUnits = units.filter((unit) => unit.id < targetUnitId);
  if (priorUnits.length === 0) return [];

  const selected: Exercise[] = [];
  for (const unit of priorUnits) {
    for (const level of unit.levels) {
      const numeric = level.exercises.find((e) => e.kind === 'numeric');
      const conceptualOrSecond =
        level.exercises.find((e) => e.kind === 'multiple-choice') ??
        level.exercises.find((e) => e.id !== numeric?.id);

      if (numeric) selected.push(numeric);
      if (conceptualOrSecond && priorUnits.length === 1) {
        selected.push(conceptualOrSecond);
      } else if (conceptualOrSecond && level.id % 2 === 0) {
        selected.push(conceptualOrSecond);
      }
    }
  }
  return selected;
}
