import { useCallback, useEffect, useState } from 'react';
import { getLevelById } from '../data/curriculum';
import { SessionResult, UserProgress } from '../types/circuit';
import {
  canTakeUnitSkipExam,
  isLevelUnlocked,
  loadUserProgress,
  resetUserProgress,
  sanitizeStudentName,
  saveUserProgress,
} from '../utils/storage';

interface CompleteLevelInput {
  levelId: number;
  totalQuestions: number;
  correctCount: number;
  errorCount: number;
  firstTryCount: number;
  sessionXp: number;
}

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(() => loadUserProgress());

  useEffect(() => {
    saveUserProgress(progress);
  }, [progress]);

  const recordAnswer = useCallback(
    ({ isCorrect, attempt }: { isCorrect: boolean; attempt: 1 | 2 }): number => {
      if (isCorrect) {
        const gainedXp = attempt === 1 ? 25 : 15;
        setProgress((prev) => {
          const nextStreak = prev.currentStreak + 1;
          return {
            ...prev,
            xp: prev.xp + gainedXp,
            currentStreak: nextStreak,
            bestStreak: Math.max(prev.bestStreak, nextStreak),
          };
        });
        return gainedXp;
      }

      setProgress((prev) => ({
        ...prev,
        currentStreak: 0,
      }));
      return 0;
    },
    []
  );

  const completeLevel = useCallback(
    ({
      levelId,
      totalQuestions,
      correctCount,
      errorCount,
      firstTryCount,
      sessionXp,
    }: CompleteLevelInput): SessionResult => {
      const scorePercent = Math.round((correctCount / totalQuestions) * 100);
      const completionBonusXp = 40;
      const totalSessionXp = sessionXp + completionBonusXp;

      const wasAlreadyCompleted = Boolean(progress.completedLevels[levelId]?.completed);
      const nextLevel = getLevelById(levelId + 1);
      const newlyUnlockedLevelId =
        !wasAlreadyCompleted && nextLevel && !isLevelUnlocked(nextLevel.id, progress)
          ? nextLevel.id
          : null;

      setProgress((prev) => {
        const existing = prev.completedLevels[levelId];
        return {
          ...prev,
          xp: prev.xp + completionBonusXp,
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
        xpEarned: totalSessionXp,
        firstTryCount,
        newlyUnlockedLevelId,
      };
    },
    [progress]
  );

  const unlockUnitByExam = useCallback((targetUnitId: number, bonusXp = 60) => {
    setProgress((prev) => {
      const alreadyUnlocked = prev.unlockedByExamUnits.includes(targetUnitId);
      return {
        ...prev,
        xp: prev.xp + bonusXp,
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

  const checkCanSkipToUnit = useCallback(
    (unitId: number) => canTakeUnitSkipExam(unitId, progress),
    [progress]
  );

  return {
    progress,
    recordAnswer,
    completeLevel,
    unlockUnitByExam,
    setTeacherUnlockAll,
    setStudentName,
    resetProgress,
    checkLevelUnlocked,
    checkCanSkipToUnit,
  };
}
