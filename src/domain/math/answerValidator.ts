import { ElectricalUnit } from '../../types/circuit';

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

/** Valida número (máx. 2 decimales, tolerancia ±3%) y unidad eléctrica (selector o texto). */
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
