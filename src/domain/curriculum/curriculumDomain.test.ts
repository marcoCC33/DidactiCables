import { describe, expect, it } from 'vitest';
import { ALL_LEVELS } from '../../data/curriculum';
import { MultipleChoiceExercise, NumericExercise } from '../../types/circuit';
import { buildUnitSkipExamQuestions } from './examBuilder';
import { shuffleMultipleChoiceExercise } from './shuffle';

describe('curriculum domain helpers', () => {
  it('shuffles multiple-choice options deterministically and keeps correct answer consistent', () => {
    const mc = ALL_LEVELS.flatMap((l) => l.exercises).find(
      (e): e is MultipleChoiceExercise => e.kind === 'multiple-choice'
    );
    expect(mc).toBeDefined();

    const originalCorrectText = mc!.options.find((o) => o.id === mc!.correctOptionId)?.text;

    // Deterministic RNG that always picks index 0
    const shuffled = shuffleMultipleChoiceExercise(mc!, () => 0) as MultipleChoiceExercise;
    expect(shuffled.options.map((o) => o.id)).toEqual(['A', 'B', 'C', 'D']);

    const newCorrectText = shuffled.options.find((o) => o.id === shuffled.correctOptionId)?.text;
    expect(newCorrectText).toBe(originalCorrectText);
    expect(shuffled.correctAnswerDisplay).not.toMatch(/^Opción\s+[A-D]:/i);
    expect(shuffled.correctAnswerDisplay).toBe(mc!.correctAnswerDisplay);
  });

  it('returns numeric exercises unchanged when passed to shuffleMultipleChoiceExercise', () => {
    const num = ALL_LEVELS.flatMap((l) => l.exercises).find(
      (e): e is NumericExercise => e.kind === 'numeric'
    );
    expect(num).toBeDefined();
    expect(shuffleMultipleChoiceExercise(num!)).toBe(num);
  });

  it('builds unit skip exam questions for units 1, 2, and 3', () => {
    expect(buildUnitSkipExamQuestions(1)).toHaveLength(0);
    expect(buildUnitSkipExamQuestions(2)).toHaveLength(4);
    expect(buildUnitSkipExamQuestions(3)).toHaveLength(6);
  });
});
