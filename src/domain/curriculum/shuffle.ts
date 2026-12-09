import { Exercise } from '../../types/circuit';

const OPTION_LETTERS: Array<'A' | 'B' | 'C' | 'D'> = ['A', 'B', 'C', 'D'];

export function shuffleMultipleChoiceExercise(
  exercise: Exercise,
  rng: () => number = Math.random
): Exercise {
  if (exercise.kind !== 'multiple-choice') return exercise;

  const shuffled = [...exercise.options];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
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

  return {
    ...exercise,
    options: relabeledOptions,
    correctOptionId: newCorrectId,
  };
}
