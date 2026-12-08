import { CURRICULUM } from '../data/curriculum';
import { ElectricalUnit, LevelSessionProgress, Unit, UserProgress } from '../types/circuit';

const STORAGE_KEY = 'didacticables_dc_progress_v1';
const LEGACY_STORAGE_KEY = 'voltpath_dc_circuits_progress_v1';

export const DEFAULT_PROGRESS: UserProgress = {
  version: 3,
  studentName: null,
  xp: 0,
  currentStreak: 0,
  bestStreak: 0,
  completedLevels: {},
  inProgressLevels: {},
  unlockedByExamUnits: [],
  teacherUnlockAll: false,
};

/**
 * Permite únicamente letras (con acentos/ñ), números, espacios y guion medio.
 * Elimina cualquier etiqueta HTML, símbolo de código o carácter potencialmente malicioso.
 */
export function sanitizeStudentName(raw: string): string {
  return raw
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .replace(/\s{2,}/g, ' ')
    .slice(0, 32);
}

export function hasDisallowedNameChars(raw: string): boolean {
  return /[^\p{L}\p{N}\s-]/u.test(raw);
}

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
            sessionXp:
              typeof val.sessionXp === 'number' && Number.isFinite(val.sessionXp)
                ? Math.max(0, Math.floor(val.sessionXp))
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
      xp: typeof parsed.xp === 'number' && Number.isFinite(parsed.xp) ? parsed.xp : 0,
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
    xp: 0,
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

/**
 * Determina si un nivel está desbloqueado para el usuario actual.
 */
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

export const ELECTRICAL_UNITS: ElectricalUnit[] = ['Ω', 'V', 'A', 'W'];

const UNIT_ALIASES: Record<ElectricalUnit, string[]> = {
  'Ω': ['ω', 'Ω', 'ohm', 'ohms', 'ohmio', 'ohmios'],
  V: ['v', 'volt', 'volts', 'voltio', 'voltios'],
  A: ['a', 'amp', 'amps', 'amperio', 'amperios', 'ampere', 'amperes'],
  W: ['w', 'watt', 'watts', 'vatio', 'vatios'],
};

function resolveUnitFromToken(token: string): ElectricalUnit | null {
  const lower = token.toLowerCase();
  for (const unit of ELECTRICAL_UNITS) {
    if (UNIT_ALIASES[unit].includes(lower) || UNIT_ALIASES[unit].includes(token)) {
      return unit;
    }
  }
  return null;
}

/**
 * Valida una respuesta numérica + unidad sin revelar la unidad de antemano:
 * - Acepta punto o coma decimal con máximo 2 decimales.
 * - Acepta la unidad elegida en el selector O escrita junto al número (ej. "3 A", "50 ohm").
 * - Aplica tolerancia de ±3% al valor numérico y comprueba coincidencia de unidad.
 */
export function validateNumericAnswer(
  rawInput: string,
  exactValue: number,
  toleranceRatio = 0.03,
  expectedUnit?: ElectricalUnit,
  selectedUnit?: ElectricalUnit | null
): {
  validFormat: boolean;
  isCorrect: boolean;
  wrongUnitOnly?: boolean;
  parsedValue: number | null;
  errorMessage?: string;
} {
  const normalized = rawInput.trim().replace(',', '.');
  if (!normalized) {
    return { validFormat: false, isCorrect: false, parsedValue: null };
  }

  const match = normalized.match(/^([-+]?\d+(?:\.\d+)?|[-+]?\.\d+)\s*([a-zA-ZΩω]+)?$/);
  if (!match) {
    return {
      validFormat: false,
      isCorrect: false,
      parsedValue: null,
      errorMessage: 'Ingresa un valor numérico válido (ejemplo: 4.5 o 4,5).',
    };
  }

  const numericPart = match[1];
  const trailingToken = match[2];

  // Enforce maximum 2 decimal places
  const decimalPart = numericPart.split('.')[1];
  if (decimalPart && decimalPart.length > 2) {
    return {
      validFormat: false,
      isCorrect: false,
      parsedValue: null,
      errorMessage: 'Solo se aceptan hasta 2 decimales (ejemplo: 3.33 o 3,33).',
    };
  }

  let resolvedUnit: ElectricalUnit | null = selectedUnit ?? null;

  if (trailingToken) {
    const parsedUnit = resolveUnitFromToken(trailingToken);
    if (!parsedUnit) {
      return {
        validFormat: false,
        isCorrect: false,
        parsedValue: null,
        errorMessage: 'Unidad no reconocida. Usa Ω, V, A o W.',
      };
    }
    resolvedUnit = parsedUnit;
  }

  if (expectedUnit && !resolvedUnit) {
    return {
      validFormat: false,
      isCorrect: false,
      parsedValue: null,
      errorMessage: 'Selecciona o escribe la unidad de tu respuesta (Ω, V, A o W).',
    };
  }

  const parsed = Number(numericPart);
  if (!Number.isFinite(parsed)) {
    return {
      validFormat: false,
      isCorrect: false,
      parsedValue: null,
      errorMessage: 'Ingresa un valor numérico válido (ejemplo: 4.5 o 4,5).',
    };
  }

  const valueMatches =
    exactValue === 0
      ? Math.abs(parsed) <= 0.01
      : Math.abs(parsed - exactValue) <= Math.abs(exactValue) * toleranceRatio + 1e-9;

  const unitMatches = !expectedUnit || resolvedUnit === expectedUnit;

  return {
    validFormat: true,
    isCorrect: valueMatches && unitMatches,
    wrongUnitOnly: valueMatches && !unitMatches,
    parsedValue: parsed,
  };
}

export function formatToleranceRange(exactValue: number, toleranceRatio = 0.03): string {
  const low = exactValue * (1 - toleranceRatio);
  const high = exactValue * (1 + toleranceRatio);
  const fmt = (n: number) => Number(n.toFixed(2)).toString();
  return `${fmt(low)} – ${fmt(high)}`;
}
