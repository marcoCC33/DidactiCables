import { useState } from 'react';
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

export default function App() {
  const {
    progress,
    recordAnswer,
    completeLevel,
    unlockUnitByExam,
    setTeacherUnlockAll,
    setStudentName,
    resetProgress,
    checkLevelUnlocked,
  } = useProgress();

  const [view, setView] = useState<ViewMode>('shell');
  const [activeTab, setActiveTab] = useState<ShellTab>('home');
  const [activeLevelId, setActiveLevelId] = useState<number>(1);
  const [skipExamUnitId, setSkipExamUnitId] = useState<number | null>(null);
  const [lastResult, setLastResult] = useState<SessionResult | null>(null);
  const [formulaOpen, setFormulaOpen] = useState(false);
  const [symbolsOpen, setSymbolsOpen] = useState(false);
  const [theoryDrawerOpen, setTheoryDrawerOpen] = useState(false);
  const [teacherOpen, setTeacherOpen] = useState(false);

  const activeLevel = getLevelById(activeLevelId) ?? ALL_LEVELS[0];
  const activeUnit = getUnitByLevelId(activeLevel.id);
  const skipExamUnit = skipExamUnitId ? getUnitById(skipExamUnitId) : undefined;

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const handleSelectLevel = (levelId: number) => {
    if (!checkLevelUnlocked(levelId)) return;
    setActiveLevelId(levelId);
    setView('theory');
    scrollToTop();
  };

  const handleStartUnitSkipExam = (unitId: number) => {
    setSkipExamUnitId(unitId);
    setView('skip-exam');
    scrollToTop();
  };

  const handleGoHome = () => {
    setView('shell');
    setActiveTab('home');
    setTheoryDrawerOpen(false);
    setSymbolsOpen(false);
    scrollToTop();
  };

  const handleChangeTab = (tab: ShellTab) => {
    setActiveTab(tab);
    setView('shell');
    scrollToTop();
  };

  const handleStartExercises = () => {
    setView('exercise');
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
    setTheoryDrawerOpen(false);
    setSymbolsOpen(false);
    setView('results');
    scrollToTop();
  };

  const handleGoToNextLevel = () => {
    const nextLevel = getLevelById(activeLevel.id + 1);
    if (!nextLevel) {
      handleGoHome();
      return;
    }
    setActiveLevelId(nextLevel.id);
    setView('theory');
    scrollToTop();
  };

  const handleRetryLevel = () => {
    setView('theory');
    scrollToTop();
  };

  const handleResetStudentProgress = (keepName: boolean) => {
    resetProgress(keepName);
    setView('shell');
    setActiveTab('home');
    setActiveLevelId(1);
    setSkipExamUnitId(null);
    setLastResult(null);
    setTheoryDrawerOpen(false);
    setSymbolsOpen(false);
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

              <RightRail progress={progress} />
            </div>

            <BottomNav activeTab={activeTab} onChangeTab={handleChangeTab} />
          </>
        )}

        {view === 'theory' && activeUnit && (
          <TheoryScreen
            unit={activeUnit}
            level={activeLevel}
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
            onExit={handleGoHome}
            onOpenFormula={() => setFormulaOpen(true)}
            onOpenTheory={() => setTheoryDrawerOpen(true)}
            onOpenSymbols={() => setSymbolsOpen(true)}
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
              setActiveLevelId(firstLevelId);
              setView('theory');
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
