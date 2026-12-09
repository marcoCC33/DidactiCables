import React, { useCallback, useEffect, useRef, useState } from 'react';
import { getLevelById, getUnitById } from '../data/curriculum';
import { SessionResult } from '../types/circuit';
import { ShellTab } from '../components/NavigationShell';

export type ViewMode =
  | 'shell'
  | 'theory'
  | 'exercise'
  | 'results'
  | 'skip-exam'
  | 'not-found'
  | 'forbidden';

export interface AppRouteState {
  view: ViewMode;
  activeTab: ShellTab;
  activeLevelId: number;
  skipExamUnitId: number | null;
  errorMessage?: string;
}

export const DEFAULT_ROUTE: AppRouteState = {
  view: 'shell',
  activeTab: 'home',
  activeLevelId: 1,
  skipExamUnitId: null,
};

export function routeToHash(route: AppRouteState): string {
  switch (route.view) {
    case 'theory':
      return `#/nivel/${route.activeLevelId}/teoria`;
    case 'exercise':
      return `#/nivel/${route.activeLevelId}/ejercicios`;
    case 'results':
      return `#/nivel/${route.activeLevelId}/resultados`;
    case 'skip-exam':
      return `#/examen-unidad/${route.skipExamUnitId ?? 2}`;
    case 'not-found':
    case 'forbidden':
      return window.location.hash || '#/';
    case 'shell':
    default:
      return route.activeTab === 'home' ? '#/' : `#/${route.activeTab}`;
  }
}

export function parseHashRoute(hash: string): AppRouteState {
  const clean = hash.replace(/^#\/?/, '').trim();
  if (!clean || clean === 'home' || clean === 'inicio') {
    return DEFAULT_ROUTE;
  }
  if (clean === 'formulas' || clean === 'achievements' || clean === 'profile') {
    return { view: 'shell', activeTab: clean, activeLevelId: 1, skipExamUnitId: null };
  }
  const levelMatch = clean.match(/^nivel\/(\d+)\/(teoria|ejercicios|resultados)$/);
  if (levelMatch) {
    const levelId = Number(levelMatch[1]);
    const sub = levelMatch[2];
    if (getLevelById(levelId)) {
      const view: ViewMode =
        sub === 'teoria' ? 'theory' : sub === 'ejercicios' ? 'exercise' : 'results';
      return { view, activeTab: 'home', activeLevelId: levelId, skipExamUnitId: null };
    }
    return {
      view: 'not-found',
      activeTab: 'home',
      activeLevelId: 1,
      skipExamUnitId: null,
      errorMessage: `No existe el Nivel ${levelId} en este curso.`,
    };
  }
  const examMatch = clean.match(/^examen-unidad\/(\d+)$/);
  if (examMatch) {
    const unitId = Number(examMatch[1]);
    if (unitId > 1 && getUnitById(unitId)) {
      return { view: 'skip-exam', activeTab: 'home', activeLevelId: 1, skipExamUnitId: unitId };
    }
    return {
      view: 'not-found',
      activeTab: 'home',
      activeLevelId: 1,
      skipExamUnitId: null,
      errorMessage: `No existe un examen de ubicación para la Unidad ${unitId}.`,
    };
  }
  return {
    view: 'not-found',
    activeTab: 'home',
    activeLevelId: 1,
    skipExamUnitId: null,
    errorMessage: 'La dirección solicitada no existe dentro de DidactiCables.',
  };
}

export function resolveGuardedRoute(
  candidate: AppRouteState,
  guards: {
    checkLevelUnlocked: (levelId: number) => boolean;
    canTakeSkipExam: (unitId: number) => boolean;
    lastResult: SessionResult | null;
  }
): AppRouteState {
  if (candidate.view === 'results') {
    if (!guards.lastResult || guards.lastResult.levelId !== candidate.activeLevelId) {
      return {
        view: 'not-found',
        activeTab: 'home',
        activeLevelId: 1,
        skipExamUnitId: null,
        errorMessage: 'Esta pantalla de resultados ya no está disponible.',
      };
    }
  } else if (candidate.view === 'theory' || candidate.view === 'exercise') {
    if (!guards.checkLevelUnlocked(candidate.activeLevelId)) {
      return {
        view: 'forbidden',
        activeTab: 'home',
        activeLevelId: 1,
        skipExamUnitId: null,
        errorMessage: `El Nivel ${candidate.activeLevelId} está bloqueado. Completa los niveles anteriores o presenta el examen de ubicación.`,
      };
    }
  } else if (candidate.view === 'skip-exam') {
    if (!candidate.skipExamUnitId || !guards.canTakeSkipExam(candidate.skipExamUnitId)) {
      return {
        view: 'forbidden',
        activeTab: 'home',
        activeLevelId: 1,
        skipExamUnitId: null,
        errorMessage: 'El examen de ubicación para esta unidad no está disponible en este momento.',
      };
    }
  }
  return candidate;
}

interface UseHashRouterOptions {
  checkLevelUnlocked: (levelId: number) => boolean;
  canTakeSkipExam: (unitId: number) => boolean;
  lastResultRef: React.RefObject<SessionResult | null>;
  onRouteChange?: (isPopState: boolean) => void;
}

const BASE_TITLE = 'DidactiCables — Circuitos Eléctricos en Corriente Directa';

export function useHashRouter({
  checkLevelUnlocked,
  canTakeSkipExam,
  lastResultRef,
  onRouteChange,
}: UseHashRouterOptions) {
  const [route, setRoute] = useState<AppRouteState>(() => {
    const parsed = parseHashRoute(window.location.hash);
    return resolveGuardedRoute(parsed, {
      checkLevelUnlocked,
      canTakeSkipExam,
      lastResult: null,
    });
  });

  const initialRouteRef = useRef(route);
  const onRouteChangeRef = useRef(onRouteChange);
  useEffect(() => {
    onRouteChangeRef.current = onRouteChange;
  }, [onRouteChange]);

  const navigateTo = useCallback((next: AppRouteState, replace = false) => {
    setRoute(next);
    onRouteChangeRef.current?.(false);

    const nextHash = routeToHash(next);
    if (replace || window.location.hash === nextHash) {
      window.history.replaceState(next, '', nextHash);
    } else {
      window.history.pushState(next, '', nextHash);
    }
  }, []);

  useEffect(() => {
    const initial = initialRouteRef.current;
    if (initial.view !== 'not-found' && initial.view !== 'forbidden') {
      window.history.replaceState(initial, '', routeToHash(initial));
    }
  }, []);

  useEffect(() => {
    if (route.view === 'not-found') {
      document.title = `404 · Página no encontrada — ${BASE_TITLE}`;
    } else if (route.view === 'forbidden') {
      document.title = `403 · Acceso restringido — ${BASE_TITLE}`;
    } else {
      document.title = BASE_TITLE;
    }
  }, [route.view]);

  useEffect(() => {
    const syncFromBrowser = (candidate: AppRouteState) => {
      const safeRoute = resolveGuardedRoute(candidate, {
        checkLevelUnlocked,
        canTakeSkipExam,
        lastResult: lastResultRef.current,
      });

      onRouteChangeRef.current?.(true);
      setRoute(safeRoute);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    const onPopState = (event: PopStateEvent) => {
      const candidate =
        event.state && typeof event.state === 'object' && 'view' in event.state
          ? (event.state as AppRouteState)
          : parseHashRoute(window.location.hash);
      syncFromBrowser(candidate);
    };

    const onHashChange = () => {
      syncFromBrowser(parseHashRoute(window.location.hash));
    };

    window.addEventListener('popstate', onPopState);
    window.addEventListener('hashchange', onHashChange);
    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('hashchange', onHashChange);
    };
  }, [canTakeSkipExam, checkLevelUnlocked, lastResultRef]);

  return {
    route,
    navigateTo,
  };
}
