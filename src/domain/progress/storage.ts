import { LevelSessionProgress, UserProgress } from '../../types/circuit';
import { sanitizeStudentName } from './sanitizer';

const STORAGE_KEY = 'didacticables_dc_progress_v1';
const LEGACY_STORAGE_KEY = 'voltpath_dc_circuits_progress_v1';

const DEFAULT_PROGRESS: UserProgress = {
  version: 3,
  studentName: null,
  currentStreak: 0,
  bestStreak: 0,
  completedLevels: {},
  inProgressLevels: {},
  unlockedByExamUnits: [],
  teacherUnlockAll: false,
};

export function loadUserProgress(): UserProgress {
  try {
    const raw =
      localStorage.getItem(STORAGE_KEY) ?? localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!raw) {
      return {
        ...DEFAULT_PROGRESS,
        completedLevels: {},
        inProgressLevels: {},
        unlockedByExamUnits: [],
      };
    }
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    if (!parsed || typeof parsed !== 'object') {
      return {
        ...DEFAULT_PROGRESS,
        completedLevels: {},
        inProgressLevels: {},
        unlockedByExamUnits: [],
      };
    }

    const unlockedByExamUnits = Array.isArray(parsed.unlockedByExamUnits)
      ? parsed.unlockedByExamUnits.filter(
          (id): id is number => typeof id === 'number' && Number.isInteger(id) && id > 1
        )
      : [];

    const sanitized =
      typeof parsed.studentName === 'string'
        ? sanitizeStudentName(parsed.studentName).trim()
        : '';
    const studentName = sanitized.length > 0 ? sanitized : null;

    const inProgressLevels: Record<number, LevelSessionProgress> = {};
    if (parsed.inProgressLevels && typeof parsed.inProgressLevels === 'object') {
      for (const [key, val] of Object.entries(parsed.inProgressLevels)) {
        const levelId = Number(key);
        if (
          Number.isInteger(levelId) &&
          levelId > 0 &&
          val &&
          typeof val === 'object' &&
          typeof val.exerciseIndex === 'number' &&
          Number.isInteger(val.exerciseIndex) &&
          val.exerciseIndex >= 0
        ) {
          inProgressLevels[levelId] = {
            levelId,
            exerciseIndex: val.exerciseIndex,
            attempt: val.attempt === 2 ? 2 : 1,
            correctCount:
              typeof val.correctCount === 'number' && Number.isFinite(val.correctCount)
                ? Math.max(0, Math.floor(val.correctCount))
                : 0,
            errorCount:
              typeof val.errorCount === 'number' && Number.isFinite(val.errorCount)
                ? Math.max(0, Math.floor(val.errorCount))
                : 0,
            firstTryCount:
              typeof val.firstTryCount === 'number' && Number.isFinite(val.firstTryCount)
                ? Math.max(0, Math.floor(val.firstTryCount))
                : 0,
            updatedAt:
              typeof val.updatedAt === 'string' ? val.updatedAt : new Date().toISOString(),
          };
        }
      }
    }

    return {
      version: 3,
      studentName,
      currentStreak:
        typeof parsed.currentStreak === 'number' && Number.isFinite(parsed.currentStreak)
          ? parsed.currentStreak
          : 0,
      bestStreak:
        typeof parsed.bestStreak === 'number' && Number.isFinite(parsed.bestStreak)
          ? parsed.bestStreak
          : 0,
      completedLevels:
        parsed.completedLevels && typeof parsed.completedLevels === 'object'
          ? parsed.completedLevels
          : {},
      inProgressLevels,
      unlockedByExamUnits,
      teacherUnlockAll: Boolean(parsed.teacherUnlockAll),
    };
  } catch {
    return {
      ...DEFAULT_PROGRESS,
      completedLevels: {},
      inProgressLevels: {},
      unlockedByExamUnits: [],
    };
  }
}

export function saveUserProgress(progress: UserProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota or private browsing errors gracefully
  }
}

export function resetUserProgress(preservedName: string | null = null): UserProgress {
  const clean: UserProgress = {
    version: 3,
    studentName: preservedName,
    currentStreak: 0,
    bestStreak: 0,
    completedLevels: {},
    inProgressLevels: {},
    unlockedByExamUnits: [],
    teacherUnlockAll: false,
  };
  try {
    localStorage.removeItem(LEGACY_STORAGE_KEY);
  } catch {
    // Ignore storage removal errors
  }
  saveUserProgress(clean);
  return clean;
}
