import { describe, expect, it } from 'vitest';
import {
  ELECTRICAL_UNITS,
  formatToleranceRange,
  validateNumericAnswer,
} from './answerValidator';

describe('answerValidator', () => {
  it('exposes the four supported electrical units', () => {
    expect(ELECTRICAL_UNITS).toEqual(['Ω', 'V', 'A', 'W']);
  });

  it('rejects empty or malformed input', () => {
    expect(validateNumericAnswer('', 10, 0.03, 'V', 'V')).toEqual({
      validFormat: false,
      isCorrect: false,
      parsedValue: null,
    });

    const malformed = validateNumericAnswer('abc', 10, 0.03, 'V', 'V');
    expect(malformed.validFormat).toBe(false);
    expect(malformed.errorMessage).toContain('válido');
  });

  it('enforces a maximum of 2 decimal places and accepts both dot and comma', () => {
    expect(validateNumericAnswer('3.33', 3.33, 0.03, 'A', 'A').isCorrect).toBe(true);
    expect(validateNumericAnswer('3,33', 3.33, 0.03, 'A', 'A').isCorrect).toBe(true);

    const tooManyDecimals = validateNumericAnswer('3.333', 3.33, 0.03, 'A', 'A');
    expect(tooManyDecimals.validFormat).toBe(false);
    expect(tooManyDecimals.errorMessage).toContain('2 decimales');
  });

  it('resolves units written inline or via selector', () => {
    expect(validateNumericAnswer('3 A', 3, 0.03, 'A', null).isCorrect).toBe(true);
    expect(validateNumericAnswer('50 ohm', 50, 0.03, 'Ω', null).isCorrect).toBe(true);
    expect(validateNumericAnswer('12 voltios', 12, 0.03, 'V', null).isCorrect).toBe(true);
    expect(validateNumericAnswer('2.5 W', 2.5, 0.03, 'W', null).isCorrect).toBe(true);
    expect(validateNumericAnswer('100 Ω', 100, 0.03, 'Ω', null).isCorrect).toBe(true);
  });

  it('rejects unknown inline units and missing required units', () => {
    const unknown = validateNumericAnswer('10 Hz', 10, 0.03, 'V', null);
    expect(unknown.validFormat).toBe(false);
    expect(unknown.errorMessage).toContain('Unidad no reconocida');

    const missing = validateNumericAnswer('10', 10, 0.03, 'V', null);
    expect(missing.validFormat).toBe(false);
    expect(missing.errorMessage).toContain('Selecciona o escribe la unidad');
  });

  it('applies ±3% tolerance and handles exactValue === 0', () => {
    expect(validateNumericAnswer('103', 100, 0.03, 'Ω', 'Ω').isCorrect).toBe(true);
    expect(validateNumericAnswer('97', 100, 0.03, 'Ω', 'Ω').isCorrect).toBe(true);
    expect(validateNumericAnswer('103.5', 100, 0.03, 'Ω', 'Ω').isCorrect).toBe(false);

    expect(validateNumericAnswer('0', 0, 0.03, 'V', 'V').isCorrect).toBe(true);
    expect(validateNumericAnswer('0.01', 0, 0.03, 'V', 'V').isCorrect).toBe(true);
    expect(validateNumericAnswer('0.05', 0, 0.03, 'V', 'V').isCorrect).toBe(false);
  });

  it('flags wrongUnitOnly when the numeric value is right but the unit is wrong', () => {
    const result = validateNumericAnswer('12 A', 12, 0.03, 'V', null);
    expect(result.validFormat).toBe(true);
    expect(result.isCorrect).toBe(false);
    expect(result.wrongUnitOnly).toBe(true);
    expect(result.parsedValue).toBe(12);
  });

  it('formats tolerance ranges cleanly', () => {
    expect(formatToleranceRange(100, 0.03)).toBe('97 – 103');
    expect(formatToleranceRange(10, 0.03)).toBe('9.7 – 10.3');
  });
});
