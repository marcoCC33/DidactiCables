import { describe, expect, it } from 'vitest';
import { UserProgress } from '../../types/circuit';
import { canTakeUnitSkipExam, computeStars, isLevelUnlocked } from './unlockRules';

function makeProgress(overrides: Partial<UserProgress> = {}): UserProgress {
  return {
    version: 3,
    studentName: 'Ana',
    currentStreak: 0,
    bestStreak: 0,
    completedLevels: {},
    inProgressLevels: {},
    unlockedByExamUnits: [],
    teacherUnlockAll: false,
    ...overrides,
  };
}

describe('unlockRules', () => {
  it('always unlocks level 1 and unlocks subsequent levels sequentially', () => {
    const fresh = makeProgress();
    expect(isLevelUnlocked(1, fresh)).toBe(true);
    expect(isLevelUnlocked(2, fresh)).toBe(false);

    const afterLevel1 = makeProgress({
      completedLevels: {
        1: {
          completed: true,
          bestScore: 100,
          bestCorrect: 4,
          lastCorrect: 4,
          lastErrors: 0,
          attempts: 1,
          completedAt: '2026-01-01T00:00:00.000Z',
        },
      },
    });
    expect(isLevelUnlocked(2, afterLevel1)).toBe(true);
    expect(isLevelUnlocked(3, afterLevel1)).toBe(false);
  });

  it('unlocks all levels when teacherUnlockAll is enabled', () => {
    const teacher = makeProgress({ teacherUnlockAll: true });
    expect(isLevelUnlocked(6, teacher)).toBe(true);
  });

  it('unlocks prior units and the first level of the target unit via skip exam', () => {
    const skippedToUnit2 = makeProgress({ unlockedByExamUnits: [2] });
    expect(isLevelUnlocked(1, skippedToUnit2)).toBe(true);
    expect(isLevelUnlocked(2, skippedToUnit2)).toBe(true);
    expect(isLevelUnlocked(3, skippedToUnit2)).toBe(true); // first level of unit 2
    expect(isLevelUnlocked(4, skippedToUnit2)).toBe(false);

    const skippedToUnit3 = makeProgress({ unlockedByExamUnits: [3] });
    expect(isLevelUnlocked(4, skippedToUnit3)).toBe(true);
    expect(isLevelUnlocked(5, skippedToUnit3)).toBe(true); // first level of unit 3
    expect(isLevelUnlocked(6, skippedToUnit3)).toBe(false);
  });

  it('determines eligibility for unit skip exams correctly', () => {
    const fresh = makeProgress();
    expect(canTakeUnitSkipExam(1, fresh)).toBe(false);
    expect(canTakeUnitSkipExam(2, fresh)).toBe(true);
    expect(canTakeUnitSkipExam(3, fresh)).toBe(true);

    const teacher = makeProgress({ teacherUnlockAll: true });
    expect(canTakeUnitSkipExam(2, teacher)).toBe(false);

    const skippedToUnit2 = makeProgress({ unlockedByExamUnits: [2] });
    expect(canTakeUnitSkipExam(2, skippedToUnit2)).toBe(false);
    expect(canTakeUnitSkipExam(3, skippedToUnit2)).toBe(true);
  });

  it('computes 0 to 3 stars based on bestScore', () => {
    expect(computeStars(0)).toBe(0);
    expect(computeStars(50)).toBe(1);
    expect(computeStars(75)).toBe(2);
    expect(computeStars(99)).toBe(2);
    expect(computeStars(100)).toBe(3);
  });
});
