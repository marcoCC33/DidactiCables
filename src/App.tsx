import { useCallback, useEffect, useRef, useState } from 'react';
import { ALL_LEVELS, getLevelById, getUnitById, getUnitByLevelId } from './data/curriculum';
import { SessionResult } from './types/circuit';
import { useProgress } from './hooks/useProgress';
import { TopBar } from './components/TopBar';
import { BottomNav, ShellTab, SideNav } from './components/NavigationShell';
import { PathMap } from './components/PathMap';
import { RightRail } from './components/RightRail';
import { AchievementsView, FormulasView, ProfileView } from './components/TabViews';
import { TheoryScreen } from './components/TheoryScreen';
import { ExerciseScreen } from './components/ExerciseScreen';
import { ResultsScreen } from './components/ResultsScreen';
import { UnitSkipExamScreen } from './components/UnitSkipExamScreen';
import { FormulaDrawer } from './components/FormulaDrawer';
import { SymbolsDrawer } from './components/SymbolsDrawer';
import { TheoryDrawer } from './components/TheoryDrawer';
import { TeacherModeModal } from './components/TeacherModeModal';
import { OnboardingNameModal } from './components/OnboardingNameModal';

type ViewMode = 'shell' | 'theory' | 'exercise' | 'results' | 'skip-exam';

interface AppRouteState {
  view: ViewMode;
  activeTab: ShellTab;
  activeLevelId: number;
  skipExamUnitId: number | null;
}

const DEFAULT_ROUTE: AppRouteState = {
  view: 'shell',
  activeTab: 'home',
  activeLevelId: 1,
  skipExamUnitId: null,
};

function routeToHash(route: AppRouteState): string {
  switch (route.view) {
    case 'theory':
      return `#/nivel/${route.activeLevelId}/teoria`;
    case 'exercise':
      return `#/nivel/${route.activeLevelId}/ejercicios`;
    case 'results':
      return `#/nivel/${route.activeLevelId}/resultados`;
    case 'skip-exam':
      return `#/examen-unidad/${route.skipExamUnitId ?? 2}`;
    case 'shell':
    default:
      return route.activeTab === 'home' ? '#/' : `#/${route.activeTab}`;
  }
}

function parseHashRoute(hash: string): AppRouteState {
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
  }
  const examMatch = clean.match(/^examen-unidad\/(\d+)$/);
  if (examMatch) {
    const unitId = Number(examMatch[1]);
    if (getUnitById(unitId)) {
      return { view: 'skip-exam', activeTab: 'home', activeLevelId: 1, skipExamUnitId: unitId };
    }
  }
  return DEFAULT_ROUTE;
}

export default function App() {
  const {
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
  } = useProgress();

  const initialRoute = (() => {
    const parsed = parseHashRoute(window.location.hash);
    if (parsed.view === 'results') return DEFAULT_ROUTE;
    if (
      (parsed.view === 'theory' || parsed.view === 'exercise') &&
      !checkLevelUnlocked(parsed.activeLevelId)
    ) {
      return DEFAULT_ROUTE;
    }
    return parsed;
  })();

  const [view, setView] = useState<ViewMode>(initialRoute.view);
  const [activeTab, setActiveTab] = useState<ShellTab>(initialRoute.activeTab);
  const [activeLevelId, setActiveLevelId] = useState<number>(initialRoute.activeLevelId);
  const [skipExamUnitId, setSkipExamUnitId] = useState<number | null>(
    initialRoute.skipExamUnitId
  );
  const [lastResult, setLastResult] = useState<SessionResult | null>(null);
  const [formulaOpen, setFormulaOpen] = useState(false);
  const [symbolsOpen, setSymbolsOpen] = useState(false);
  const [theoryDrawerOpen, setTheoryDrawerOpen] = useState(false);
  const [teacherOpen, setTeacherOpen] = useState(false);

  const lastResultRef = useRef<SessionResult | null>(null);
  lastResultRef.current = lastResult;

  const activeLevel = getLevelById(activeLevelId) ?? ALL_LEVELS[0];
  const activeUnit = getUnitByLevelId(activeLevel.id);
  const skipExamUnit = skipExamUnitId ? getUnitById(skipExamUnitId) : undefined;

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const navigateTo = useCallback(
    (next: AppRouteState, replace = false) => {
      setView(next.view);
      setActiveTab(next.activeTab);
      setActiveLevelId(next.activeLevelId);
      setSkipExamUnitId(next.skipExamUnitId);
      setFormulaOpen(false);
      setSymbolsOpen(false);
      setTheoryDrawerOpen(false);

      const nextHash = routeToHash(next);
      if (replace || window.location.hash === nextHash) {
        window.history.replaceState(next, '', nextHash);
      } else {
        window.history.pushState(next, '', nextHash);
      }
    },
    []
  );

  // Initialize history state on mount so Back button stays inside the app
  useEffect(() => {
    const current: AppRouteState = {
      view,
      activeTab,
      activeLevelId,
      skipExamUnitId,
    };
    window.history.replaceState(current, '', routeToHash(current));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Handle browser Back / Forward navigation
  useEffect(() => {
    const onPopState = (event: PopStateEvent) => {
      const candidate =
        event.state && typeof event.state === 'object' && 'view' in event.state
          ? (event.state as AppRouteState)
          : parseHashRoute(window.location.hash);

      let safeRoute = candidate;
      if (
        safeRoute.view === 'results' &&
        (!lastResultRef.current || lastResultRef.current.levelId !== safeRoute.activeLevelId)
      ) {
        safeRoute = DEFAULT_ROUTE;
      } else if (
        (safeRoute.view === 'theory' || safeRoute.view === 'exercise') &&
        !checkLevelUnlocked(safeRoute.activeLevelId)
      ) {
        safeRoute = DEFAULT_ROUTE;
      }

      setFormulaOpen(false);
      setSymbolsOpen(false);
      setTheoryDrawerOpen(false);
      setTeacherOpen(false);
      setView(safeRoute.view);
      setActiveTab(safeRoute.activeTab);
      setActiveLevelId(safeRoute.activeLevelId);
      setSkipExamUnitId(safeRoute.skipExamUnitId);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [checkLevelUnlocked]);

  const handleSelectLevel = (levelId: number) => {
    if (!checkLevelUnlocked(levelId)) return;
    navigateTo({
      view: 'theory',
      activeTab: 'home',
      activeLevelId: levelId,
      skipExamUnitId: null,
    });
    scrollToTop();
  };

  const handleResumeLevel = (levelId: number) => {
    if (!checkLevelUnlocked(levelId)) return;
    navigateTo({
      view: 'exercise',
      activeTab: 'home',
      activeLevelId: levelId,
      skipExamUnitId: null,
    });
    scrollToTop();
  };

  const handleRestartLevel = (levelId: number) => {
    if (!checkLevelUnlocked(levelId)) return;
    clearLevelSessionProgress(levelId);
    navigateTo({
      view: 'theory',
      activeTab: 'home',
      activeLevelId: levelId,
      skipExamUnitId: null,
    });
    scrollToTop();
  };

  const handleStartUnitSkipExam = (unitId: number) => {
    navigateTo({
      view: 'skip-exam',
      activeTab: 'home',
      activeLevelId,
      skipExamUnitId: unitId,
    });
    scrollToTop();
  };

  const handleGoHome = () => {
    navigateTo({
      view: 'shell',
      activeTab: 'home',
      activeLevelId,
      skipExamUnitId: null,
    });
    scrollToTop();
  };

  const handleChangeTab = (tab: ShellTab) => {
    navigateTo({
      view: 'shell',
      activeTab: tab,
      activeLevelId,
      skipExamUnitId: null,
    });
    scrollToTop();
  };

  const handleScrollToUnit = (unitId: number) => {
    const scrollToTarget = () => {
      const el = document.getElementById(`unit-section-${unitId}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    if (view !== 'shell' || activeTab !== 'home') {
      navigateTo({
        view: 'shell',
        activeTab: 'home',
        activeLevelId,
        skipExamUnitId: null,
      });
      window.setTimeout(scrollToTarget, 80);
    } else {
      scrollToTarget();
    }
  };

  const handleStartExercises = () => {
    navigateTo({
      view: 'exercise',
      activeTab: 'home',
      activeLevelId: activeLevel.id,
      skipExamUnitId: null,
    });
    scrollToTop();
  };

  const handleCompleteLevel = ({
    correctCount,
    errorCount,
    firstTryCount,
    sessionXp,
  }: {
    correctCount: number;
    errorCount: number;
    firstTryCount: number;
    sessionXp: number;
  }) => {
    const result = completeLevel({
      levelId: activeLevel.id,
      totalQuestions: activeLevel.exercises.length,
      correctCount,
      errorCount,
      firstTryCount,
      sessionXp,
    });

    setLastResult(result);
    navigateTo(
      {
        view: 'results',
        activeTab: 'home',
        activeLevelId: activeLevel.id,
        skipExamUnitId: null,
      },
      true
    );
    scrollToTop();
  };

  const handleGoToNextLevel = () => {
    const nextLevel = getLevelById(activeLevel.id + 1);
    if (!nextLevel) {
      handleGoHome();
      return;
    }
    navigateTo({
      view: 'theory',
      activeTab: 'home',
      activeLevelId: nextLevel.id,
      skipExamUnitId: null,
    });
    scrollToTop();
  };

  const handleRetryLevel = () => {
    navigateTo({
      view: 'theory',
      activeTab: 'home',
      activeLevelId: activeLevel.id,
      skipExamUnitId: null,
    });
    scrollToTop();
  };

  const handleResetStudentProgress = (keepName: boolean) => {
    resetProgress(keepName);
    setLastResult(null);
    navigateTo(DEFAULT_ROUTE, true);
  };

  const nextLevel = getLevelById(activeLevel.id + 1);
  const showOnboardingModal = progress.studentName === null && !teacherOpen;

  return (
    <div className="min-h-screen bg-stone-50 text-slate-900 flex flex-col">
      <TopBar
        progress={progress}
        onGoHome={handleGoHome}
        onOpenTeacherMode={() => setTeacherOpen(true)}
      />

      <div className="flex-1">
        {view === 'shell' && (
          <>
            <div className="max-w-[1160px] mx-auto px-4 sm:px-6 pt-5 sm:pt-7 pb-10 lg:pb-16 grid grid-cols-1 lg:grid-cols-[200px_minmax(0,560px)_300px] justify-center gap-8 items-start">
              <SideNav activeTab={activeTab} onChangeTab={handleChangeTab} />

              <main className="w-full max-w-[560px] mx-auto">
                {activeTab === 'home' && (
                  <PathMap
                    progress={progress}
                    onSelectLevel={handleSelectLevel}
                    onResumeLevel={handleResumeLevel}
                    onRestartLevel={handleRestartLevel}
                    onStartUnitSkipExam={handleStartUnitSkipExam}
                    onDisableTeacherUnlock={() => setTeacherUnlockAll(false)}
                  />
                )}
                {activeTab === 'formulas' && <FormulasView />}
                {activeTab === 'achievements' && <AchievementsView progress={progress} />}
                {activeTab === 'profile' && (
                  <ProfileView progress={progress} onUpdateName={setStudentName} />
                )}
              </main>

              <RightRail
                progress={progress}
                onScrollToUnit={handleScrollToUnit}
              />
            </div>

            <BottomNav activeTab={activeTab} onChangeTab={handleChangeTab} />
          </>
        )}

        {view === 'theory' && activeUnit && (
          <TheoryScreen
            unit={activeUnit}
            level={activeLevel}
            savedProgress={progress.inProgressLevels[activeLevel.id]}
            onBackToMap={handleGoHome}
            onStartExercises={handleStartExercises}
          />
        )}

        {view === 'exercise' && activeUnit && (
          <ExerciseScreen
            key={`exercise-${activeLevel.id}`}
            unit={activeUnit}
            level={activeLevel}
            currentStreak={progress.currentStreak}
            initialSession={progress.inProgressLevels[activeLevel.id]}
            onExit={handleGoHome}
            onOpenFormula={() => setFormulaOpen(true)}
            onOpenTheory={() => setTheoryDrawerOpen(true)}
            onOpenSymbols={() => setSymbolsOpen(true)}
            onSaveSessionProgress={saveLevelSessionProgress}
            onAnswerOutcome={recordAnswer}
            onCompleteLevel={handleCompleteLevel}
          />
        )}

        {view === 'results' && activeUnit && lastResult && (
          <ResultsScreen
            unit={activeUnit}
            level={activeLevel}
            result={lastResult}
            currentStreak={progress.currentStreak}
            isFirstCompletion={progress.completedLevels[activeLevel.id]?.attempts === 1}
            hasNextLevel={Boolean(nextLevel)}
            nextLevelTitle={nextLevel?.title}
            onGoToNextLevel={handleGoToNextLevel}
            onRetryLevel={handleRetryLevel}
            onBackToMap={handleGoHome}
          />
        )}

        {view === 'skip-exam' && skipExamUnit && (
          <UnitSkipExamScreen
            key={`skip-exam-${skipExamUnit.id}`}
            targetUnit={skipExamUnit}
            onExit={handleGoHome}
            onOpenFormula={() => setFormulaOpen(true)}
            onOpenSymbols={() => setSymbolsOpen(true)}
            onPassExam={(unitId) => unlockUnitByExam(unitId)}
            onGoToUnlockedUnit={(firstLevelId) => {
              navigateTo({
                view: 'theory',
                activeTab: 'home',
                activeLevelId: firstLevelId,
                skipExamUnitId: null,
              });
              scrollToTop();
            }}
          />
        )}
      </div>

      {/* Subtle developer footer */}
      {view === 'shell' && (
        <footer className="mt-auto border-t border-stone-200/80 py-5 pb-24 lg:pb-6 px-4 text-center text-xs text-slate-400">
          <div className="max-w-[1160px] mx-auto flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2">
            <span className="font-display font-bold text-slate-500">DidactiCables</span>
            <span aria-hidden="true" className="hidden sm:inline">
              ·
            </span>
            <span>Circuitos Eléctricos en Corriente Directa</span>
            <span aria-hidden="true" className="hidden sm:inline">
              ·
            </span>
            <span>Desarrollado por Equipo DidactiCables</span>
          </div>
        </footer>
      )}

      {/* First-visit student name modal */}
      <OnboardingNameModal
        open={showOnboardingModal}
        onConfirmName={setStudentName}
      />

      {/* Quick Formula Sheet Drawer (available during exercises and exams) */}
      <FormulaDrawer
        open={formulaOpen}
        onClose={() => setFormulaOpen(false)}
        activeUnitId={
          view === 'skip-exam' && skipExamUnit
            ? skipExamUnit.id
            : view !== 'shell'
              ? activeLevel.unitId
              : undefined
        }
      />

      {/* Quick Circuit Symbols Guide Drawer (during exercises and exams) */}
      <SymbolsDrawer
        open={symbolsOpen}
        onClose={() => setSymbolsOpen(false)}
      />

      {/* Quick Level Theory Drawer (during exercises) */}
      {activeUnit && (
        <TheoryDrawer
          open={theoryDrawerOpen}
          onClose={() => setTheoryDrawerOpen(false)}
          unit={activeUnit}
          level={activeLevel}
        />
      )}

      {/* Teacher Mode PIN + Question Bank + Evaluation Unlock Modal */}
      <TeacherModeModal
        open={teacherOpen}
        onClose={() => setTeacherOpen(false)}
        studentName={progress.studentName}
        teacherUnlockAll={progress.teacherUnlockAll}
        onToggleTeacherUnlockAll={setTeacherUnlockAll}
        onResetStudentProgress={handleResetStudentProgress}
      />
    </div>
  );
}
