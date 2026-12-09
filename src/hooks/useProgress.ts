import { useCallback, useEffect, useState } from 'react';
import { getLevelById } from '../data/curriculum';
import { LevelSessionProgress, SessionResult, UserProgress } from '../types/circuit';
import {
  loadUserProgress,
  resetUserProgress,
  saveUserProgress,
} from '../domain/progress/storage';
import { sanitizeStudentName } from '../domain/progress/sanitizer';
import { isLevelUnlocked } from '../domain/progress/unlockRules';

interface CompleteLevelInput {
  levelId: number;
  totalQuestions: number;
  correctCount: number;
  errorCount: number;
  firstTryCount: number;
}

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(() => loadUserProgress());

  useEffect(() => {
    saveUserProgress(progress);
  }, [progress]);

  const recordAnswer = useCallback(({ isCorrect }: { isCorrect: boolean }): void => {
    if (isCorrect) {
      setProgress((prev) => {
        const nextStreak = prev.currentStreak + 1;
        return {
          ...prev,
          currentStreak: nextStreak,
          bestStreak: Math.max(prev.bestStreak, nextStreak),
        };
      });
      return;
    }

    setProgress((prev) => ({
      ...prev,
      currentStreak: 0,
    }));
  }, []);

  const completeLevel = useCallback(
    ({
      levelId,
      totalQuestions,
      correctCount,
      errorCount,
      firstTryCount,
    }: CompleteLevelInput): SessionResult => {
      const scorePercent = Math.round((correctCount / totalQuestions) * 100);
      const requiredCorrect = Math.ceil(totalQuestions * 0.75);
      const passed = correctCount >= requiredCorrect;

      const wasAlreadyCompleted = Boolean(progress.completedLevels[levelId]?.completed);
      const nextLevel = getLevelById(levelId + 1);
      const newlyUnlockedLevelId =
        passed && !wasAlreadyCompleted && nextLevel && !isLevelUnlocked(nextLevel.id, progress)
          ? nextLevel.id
          : null;

      setProgress((prev) => {
        const existing = prev.completedLevels[levelId];
        const nextInProgress = { ...prev.inProgressLevels };
        delete nextInProgress[levelId];

        if (!passed) {
          return {
            ...prev,
            inProgressLevels: nextInProgress,
          };
        }

        return {
          ...prev,
          inProgressLevels: nextInProgress,
          completedLevels: {
            ...prev.completedLevels,
            [levelId]: {
              completed: true,
              bestScore: Math.max(existing?.bestScore ?? 0, scorePercent),
              bestCorrect: Math.max(existing?.bestCorrect ?? 0, correctCount),
              lastCorrect: correctCount,
              lastErrors: errorCount,
              attempts: (existing?.attempts ?? 0) + 1,
              completedAt: new Date().toISOString(),
            },
          },
        };
      });

      return {
        levelId,
        correctCount,
        errorCount,
        totalQuestions,
        scorePercent,
        passed,
        firstTryCount,
        newlyUnlockedLevelId,
      };
    },
    [progress]
  );

  const saveLevelSessionProgress = useCallback((session: LevelSessionProgress) => {
    setProgress((prev) => ({
      ...prev,
      inProgressLevels: {
        ...prev.inProgressLevels,
        [session.levelId]: session,
      },
    }));
  }, []);

  const clearLevelSessionProgress = useCallback((levelId: number) => {
    setProgress((prev) => {
      if (!prev.inProgressLevels[levelId]) return prev;
      const nextInProgress = { ...prev.inProgressLevels };
      delete nextInProgress[levelId];
      return {
        ...prev,
        inProgressLevels: nextInProgress,
      };
    });
  }, []);

  const unlockUnitByExam = useCallback((targetUnitId: number) => {
    setProgress((prev) => {
      const alreadyUnlocked = prev.unlockedByExamUnits.includes(targetUnitId);
      return {
        ...prev,
        unlockedByExamUnits: alreadyUnlocked
          ? prev.unlockedByExamUnits
          : [...prev.unlockedByExamUnits, targetUnitId],
      };
    });
  }, []);

  const setTeacherUnlockAll = useCallback((enabled: boolean) => {
    setProgress((prev) => ({
      ...prev,
      teacherUnlockAll: enabled,
    }));
  }, []);

  const setStudentName = useCallback((name: string) => {
    const cleaned = sanitizeStudentName(name).trim();
    if (!cleaned) return;
    setProgress((prev) => ({
      ...prev,
      studentName: cleaned,
    }));
  }, []);

  const resetProgress = useCallback(
    (keepName = false) => {
      const clean = resetUserProgress(keepName ? progress.studentName : null);
      setProgress(clean);
    },
    [progress.studentName]
  );

  const checkLevelUnlocked = useCallback(
    (levelId: number) => isLevelUnlocked(levelId, progress),
    [progress]
  );

  return {
    progress,
    recordAnswer,
    completeLevel,
    saveLevelSessionProgress,
    clearLevelSessionProgress,
    unlockUnitByExam,
    setTeacherUnlockAll,
    setStudentName,
    resetProgress,
    checkLevelUnlocked,
  };
}
