import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { ALL_LEVELS, getLevelById, getUnitById, getUnitByLevelId } from './data/curriculum';
import { canTakeUnitSkipExam } from './domain/progress/unlockRules';
import { SessionResult } from './types/circuit';
import { useProgress } from './hooks/useProgress';
import { DEFAULT_ROUTE, useHashRouter } from './hooks/useHashRouter';
import { TopBar } from './components/TopBar';
import { ShellTab } from './components/NavigationShell';
import { PathMap } from './components/PathMap';
import { ErrorScreen } from './components/ErrorScreen';
import { FormulaDrawer } from './components/FormulaDrawer';
import { SymbolsDrawer } from './components/SymbolsDrawer';
import { TheoryDrawer } from './components/TheoryDrawer';
import { OnboardingNameModal } from './components/OnboardingNameModal';
import { AppShellTemplate } from './components/templates/AppShellTemplate';

const TheoryScreen = lazy(() =>
  import('./components/TheoryScreen').then((m) => ({ default: m.TheoryScreen }))
);
const ExerciseScreen = lazy(() =>
  import('./components/ExerciseScreen').then((m) => ({ default: m.ExerciseScreen }))
);
const ResultsScreen = lazy(() =>
  import('./components/ResultsScreen').then((m) => ({ default: m.ResultsScreen }))
);
const UnitSkipExamScreen = lazy(() =>
  import('./components/UnitSkipExamScreen').then((m) => ({ default: m.UnitSkipExamScreen }))
);
const FormulasPage = lazy(() =>
  import('./pages/FormulasPage').then((m) => ({ default: m.FormulasPage }))
);
const AchievementsPage = lazy(() =>
  import('./pages/AchievementsPage').then((m) => ({ default: m.AchievementsPage }))
);
const ProfilePage = lazy(() =>
  import('./pages/ProfilePage').then((m) => ({ default: m.ProfilePage }))
);
const TeacherModeModal = lazy(() =>
  import('./components/organisms/teacher/TeacherModeModal').then((m) => ({
    default: m.TeacherModeModal,
  }))
);

function ScreenLoader() {
  return (
    <div className="py-16 flex items-center justify-center text-sm font-display font-bold text-slate-500">
      Cargando...
    </div>
  );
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

  const [lastResult, setLastResult] = useState<SessionResult | null>(null);
  const [formulaOpen, setFormulaOpen] = useState(false);
  const [symbolsOpen, setSymbolsOpen] = useState(false);
  const [theoryDrawerOpen, setTheoryDrawerOpen] = useState(false);
  const [teacherOpen, setTeacherOpen] = useState(false);

  const lastResultRef = useRef<SessionResult | null>(null);
  useEffect(() => {
    lastResultRef.current = lastResult;
  }, [lastResult]);

  const scrollTimerRef = useRef<number | null>(null);
  useEffect(() => {
    return () => {
      if (scrollTimerRef.current !== null) {
        window.clearTimeout(scrollTimerRef.current);
      }
    };
  }, []);

  const closeOverlays = useCallback((isPopState: boolean) => {
    setFormulaOpen(false);
    setSymbolsOpen(false);
    setTheoryDrawerOpen(false);
    if (isPopState) {
      setTeacherOpen(false);
    }
  }, []);

  const canTakeSkipExam = useCallback(
    (unitId: number) => canTakeUnitSkipExam(unitId, progress),
    [progress]
  );

  const { route, navigateTo } = useHashRouter({
    checkLevelUnlocked,
    canTakeSkipExam,
    lastResultRef,
    onRouteChange: closeOverlays,
  });

  const { view, activeTab, activeLevelId, skipExamUnitId } = route;
  const activeLevel = getLevelById(activeLevelId) ?? ALL_LEVELS[0];
  const activeUnit = getUnitByLevelId(activeLevel.id);
  const skipExamUnit = skipExamUnitId ? getUnitById(skipExamUnitId) : undefined;

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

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
      if (scrollTimerRef.current !== null) {
        window.clearTimeout(scrollTimerRef.current);
      }
      scrollTimerRef.current = window.setTimeout(() => {
        scrollToTarget();
        scrollTimerRef.current = null;
      }, 80);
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
  }: {
    correctCount: number;
    errorCount: number;
    firstTryCount: number;
  }) => {
    const result = completeLevel({
      levelId: activeLevel.id,
      totalQuestions: activeLevel.exercises.length,
      correctCount,
      errorCount,
      firstTryCount,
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
          <AppShellTemplate
            activeTab={activeTab}
            progress={progress}
            onChangeTab={handleChangeTab}
            onScrollToUnit={handleScrollToUnit}
          >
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
            {activeTab === 'formulas' && (
              <Suspense fallback={<ScreenLoader />}>
                <FormulasPage />
              </Suspense>
            )}
            {activeTab === 'achievements' && (
              <Suspense fallback={<ScreenLoader />}>
                <AchievementsPage progress={progress} />
              </Suspense>
            )}
            {activeTab === 'profile' && (
              <Suspense fallback={<ScreenLoader />}>
                <ProfilePage progress={progress} onUpdateName={setStudentName} />
              </Suspense>
            )}
          </AppShellTemplate>
        )}

        {view === 'theory' && activeUnit && (
          <Suspense fallback={<ScreenLoader />}>
            <TheoryScreen
              unit={activeUnit}
              level={activeLevel}
              savedProgress={progress.inProgressLevels[activeLevel.id]}
              onBackToMap={handleGoHome}
              onStartExercises={handleStartExercises}
            />
          </Suspense>
        )}

        {view === 'exercise' && activeUnit && (
          <Suspense fallback={<ScreenLoader />}>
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
          </Suspense>
        )}

        {view === 'results' && activeUnit && lastResult && (
          <Suspense fallback={<ScreenLoader />}>
            <ResultsScreen
              unit={activeUnit}
              level={activeLevel}
              result={lastResult}
              currentStreak={progress.currentStreak}
              hasNextLevel={Boolean(nextLevel)}
              nextLevelTitle={nextLevel?.title}
              onGoToNextLevel={handleGoToNextLevel}
              onRetryLevel={handleRetryLevel}
              onBackToMap={handleGoHome}
            />
          </Suspense>
        )}

        {view === 'skip-exam' && skipExamUnit && (
          <Suspense fallback={<ScreenLoader />}>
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
          </Suspense>
        )}

        {view === 'not-found' && (
          <ErrorScreen
            code={404}
            title="Página no encontrada"
            message={
              route.errorMessage ||
              'La ruta a la que intentas acceder no existe en DidactiCables.'
            }
            onGoHome={handleGoHome}
          />
        )}

        {view === 'forbidden' && (
          <ErrorScreen
            code={403}
            title="Acceso restringido"
            message={
              route.errorMessage ||
              'Aún no tienes acceso a este contenido. Completa los niveles previos para desbloquearlo.'
            }
            onGoHome={handleGoHome}
          />
        )}
      </div>

      {view === 'shell' && (
        <footer className="mt-auto border-t border-stone-200/80 py-5 pb-24 lg:pb-6 px-4 text-center text-xs text-slate-400">
          <div className="max-w-[1160px] mx-auto flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2">
            <span className="font-display font-bold text-slate-500">DidactiCables</span>
            <span aria-hidden="true" className="hidden sm:inline">
              ·
            </span>
            <span>Circuitos Eléctricos en Corriente Directa</span>
          </div>
        </footer>
      )}

      <OnboardingNameModal
        open={showOnboardingModal}
        onConfirmName={setStudentName}
      />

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

      <SymbolsDrawer
        open={symbolsOpen}
        onClose={() => setSymbolsOpen(false)}
      />

      {activeUnit && (
        <TheoryDrawer
          open={theoryDrawerOpen}
          onClose={() => setTheoryDrawerOpen(false)}
          unit={activeUnit}
          level={activeLevel}
        />
      )}

      {teacherOpen && (
        <Suspense fallback={null}>
          <TeacherModeModal
            open={teacherOpen}
            onClose={() => setTeacherOpen(false)}
            studentName={progress.studentName}
            teacherUnlockAll={progress.teacherUnlockAll}
            onToggleTeacherUnlockAll={setTeacherUnlockAll}
            onResetStudentProgress={handleResetStudentProgress}
          />
        </Suspense>
      )}
    </div>
  );
}
