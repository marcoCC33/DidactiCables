import { Exercise, Level, Unit } from '../types/circuit';
import { UNIT_1 } from './units/unit1';
import { UNIT_2 } from './units/unit2';
import { UNIT_3 } from './units/unit3';

export const CURRICULUM: Unit[] = [UNIT_1, UNIT_2, UNIT_3];

export const ALL_LEVELS: Level[] = CURRICULUM.flatMap((unit) => unit.levels);

export function getLevelById(levelId: number): Level | undefined {
  return ALL_LEVELS.find((lvl) => lvl.id === levelId);
}

export function getUnitById(unitId: number): Unit | undefined {
  return CURRICULUM.find((unit) => unit.id === unitId);
}

export function getUnitByLevelId(levelId: number): Unit | undefined {
  return CURRICULUM.find((unit) => unit.levels.some((lvl) => lvl.id === levelId));
}

const OPTION_LETTERS: Array<'A' | 'B' | 'C' | 'D'> = ['A', 'B', 'C', 'D'];

/**
 * Aleatoriza el orden de las opciones de un ejercicio de opción múltiple (Fisher-Yates),
 * reasignando las letras A–D en orden visual y actualizando `correctOptionId` y `correctAnswerDisplay`.
 */
export function shuffleMultipleChoiceExercise(exercise: Exercise): Exercise {
  if (exercise.kind !== 'multiple-choice') return exercise;

  const shuffled = [...exercise.options];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  let newCorrectId = exercise.correctOptionId;
  const relabeledOptions = shuffled.map((opt, idx) => {
    const letter = OPTION_LETTERS[idx] ?? opt.id;
    if (opt.id === exercise.correctOptionId) {
      newCorrectId = letter;
    }
    return {
      ...opt,
      id: letter,
    };
  });

  const updatedAnswerDisplay = exercise.correctAnswerDisplay.replace(
    /^Opción\s+[A-D]:/i,
    `Opción ${newCorrectId}:`
  );

  return {
    ...exercise,
    options: relabeledOptions,
    correctOptionId: newCorrectId,
    correctAnswerDisplay: updatedAnswerDisplay,
  };
}

/**
 * Genera el banco de preguntas para el examen de salto de unidad,
 * seleccionando ejercicios representativos de todas las unidades previas.
 */
export function buildUnitSkipExamQuestions(targetUnitId: number): Exercise[] {
  const priorUnits = CURRICULUM.filter((unit) => unit.id < targetUnitId);
  if (priorUnits.length === 0) return [];

  // Para Unidad 2 (2 niveles previos): 2 ejercicios por nivel = 4 preguntas
  // Para Unidad 3 (4 niveles previos): 2 ejercicios clave por nivel = 8 preguntas (o hasta 6)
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
