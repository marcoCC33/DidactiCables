import { CURRICULUM } from '../data/curriculum';
import { ElectricalUnit, Unit, UserProgress } from '../types/circuit';

const STORAGE_KEY = 'didacticables_dc_progress_v1';
const LEGACY_STORAGE_KEY = 'voltpath_dc_circuits_progress_v1';

export const DEFAULT_PROGRESS: UserProgress = {
  version: 2,
  xp: 0,
  currentStreak: 0,
  bestStreak: 0,
  completedLevels: {},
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
        unlockedByExamUnits: [],
      };
    }
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    if (!parsed || typeof parsed !== 'object') {
      return {
        ...DEFAULT_PROGRESS,
        completedLevels: {},
        unlockedByExamUnits: [],
      };
    }

    const unlockedByExamUnits = Array.isArray(parsed.unlockedByExamUnits)
      ? parsed.unlockedByExamUnits.filter(
          (id): id is number => typeof id === 'number' && Number.isInteger(id) && id > 1
        )
      : [];

    return {
      version: 2,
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
      unlockedByExamUnits,
      teacherUnlockAll: Boolean(parsed.teacherUnlockAll),
    };
  } catch {
    return {
      ...DEFAULT_PROGRESS,
      completedLevels: {},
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

export function resetUserProgress(): UserProgress {
  const clean: UserProgress = {
    version: 2,
    xp: 0,
    currentStreak: 0,
    bestStreak: 0,
    completedLevels: {},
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
 * Determina si un nivel está desbloqueado para el usuario actual:
 * - Siempre abierto si el docente activó `teacherUnlockAll`.
 * - Nivel 1 siempre abierto.
 * - Abierto si el nivel inmediato anterior fue completado.
 * - Abierto si el estudiante aprobó un examen de salto de unidad que cubre este nivel
 *   (desbloquea todas las unidades previas y el primer nivel de la unidad destino).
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

/**
 * Indica si una unidad está bloqueada y ofrece la opción de examen de ubicación
 * para saltarse las unidades anteriores.
 */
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

const UNIT_ALIASES: Record<ElectricalUnit, string[]> = {
  'Ω': ['ω', 'Ω', 'ohm', 'ohms', 'ohmio', 'ohmios'],
  V: ['v', 'volt', 'volts', 'voltio', 'voltios'],
  A: ['a', 'amp', 'amps', 'amperio', 'amperios', 'ampere', 'amperes'],
  W: ['w', 'watt', 'watts', 'vatio', 'vatios'],
};

const ALL_UNIT_TOKENS = Object.values(UNIT_ALIASES)
  .flat()
  .sort((a, b) => b.length - a.length);

/**
 * Validates a numeric string input against an exact value with a ±3% rounding tolerance.
 * Accepts both '.' and ',' as decimal separators and tolerates trailing electrical units
 * (e.g., "3 A", "3A", "50 ohm", "12V").
 */
export function validateNumericAnswer(
  rawInput: string,
  exactValue: number,
  toleranceRatio = 0.03,
  expectedUnit?: ElectricalUnit
): {
  validFormat: boolean;
  isCorrect: boolean;
  parsedValue: number | null;
  errorMessage?: string;
} {
  let normalized = rawInput.trim().replace(',', '.');
  if (!normalized) {
    return { validFormat: false, isCorrect: false, parsedValue: null };
  }

  // Extract optional trailing unit suffix after a numeric prefix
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
  const trailingToken = match[2]?.toLowerCase();

  if (trailingToken) {
    const isKnownUnit = ALL_UNIT_TOKENS.includes(trailingToken);
    if (!isKnownUnit) {
      return {
        validFormat: false,
        isCorrect: false,
        parsedValue: null,
        errorMessage: expectedUnit
          ? `Ingresa solo el número (la unidad ya está fija en ${expectedUnit}).`
          : 'Ingresa un valor numérico válido (ejemplo: 4.5 o 4,5).',
      };
    }

    if (expectedUnit && !UNIT_ALIASES[expectedUnit].includes(trailingToken)) {
      return {
        validFormat: false,
        isCorrect: false,
        parsedValue: null,
        errorMessage: `La respuesta esperada está en ${expectedUnit}; ingresa solo el número o usa ${expectedUnit}.`,
      };
    }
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

  if (exactValue === 0) {
    return {
      validFormat: true,
      isCorrect: Math.abs(parsed) <= 0.01,
      parsedValue: parsed,
    };
  }

  const maxAllowedDelta = Math.abs(exactValue) * toleranceRatio;
  const delta = Math.abs(parsed - exactValue);
  return {
    validFormat: true,
    isCorrect: delta <= maxAllowedDelta + 1e-9,
    parsedValue: parsed,
  };
}

export function formatToleranceRange(exactValue: number, toleranceRatio = 0.03): string {
  const low = exactValue * (1 - toleranceRatio);
  const high = exactValue * (1 + toleranceRatio);
  const fmt = (n: number) => Number(n.toFixed(2)).toString();
  return `${fmt(low)} – ${fmt(high)}`;
}
