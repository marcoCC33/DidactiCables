import { describe, expect, it } from 'vitest';
import { DEFAULT_ROUTE, parseHashRoute, resolveGuardedRoute } from './useHashRouter';

describe('useHashRouter helpers', () => {
  it('parses valid shell, level, and unit skip exam routes', () => {
    expect(parseHashRoute('')).toEqual(DEFAULT_ROUTE);
    expect(parseHashRoute('#/')).toEqual(DEFAULT_ROUTE);
    expect(parseHashRoute('#/formulas').activeTab).toBe('formulas');
    expect(parseHashRoute('#/nivel/2/teoria')).toMatchObject({
      view: 'theory',
      activeLevelId: 2,
    });
    expect(parseHashRoute('#/examen-unidad/2')).toMatchObject({
      view: 'skip-exam',
      skipExamUnitId: 2,
    });
  });

  it('returns not-found (404) for invalid routes and impossible unit skip exams', () => {
    expect(parseHashRoute('#/examen-unidad/1').view).toBe('not-found');
    expect(parseHashRoute('#/examen-unidad/99').view).toBe('not-found');
    expect(parseHashRoute('#/nivel/99/teoria').view).toBe('not-found');
    expect(parseHashRoute('#/ruta-inexistente').view).toBe('not-found');
  });

  it('enforces 403 forbidden and 404 guards in resolveGuardedRoute', () => {
    const lockedLevel = resolveGuardedRoute(parseHashRoute('#/nivel/3/ejercicios'), {
      checkLevelUnlocked: (id) => id === 1,
      canTakeSkipExam: () => true,
      lastResult: null,
    });
    expect(lockedLevel.view).toBe('forbidden');

    const unavailableExam = resolveGuardedRoute(parseHashRoute('#/examen-unidad/2'), {
      checkLevelUnlocked: () => true,
      canTakeSkipExam: () => false,
      lastResult: null,
    });
    expect(unavailableExam.view).toBe('forbidden');

    const expiredResults = resolveGuardedRoute(parseHashRoute('#/nivel/1/resultados'), {
      checkLevelUnlocked: () => true,
      canTakeSkipExam: () => true,
      lastResult: null,
    });
    expect(expiredResults.view).toBe('not-found');
  });
});
