import { useState } from 'react';
import { ALL_LEVELS, getLevelById, getUnitById, getUnitByLevelId } from './data/curriculum';
import { SessionResult } from './types/circuit';
import { useProgress } from './hooks/useProgress';
import { TopBar } from './components/TopBar';
import { LearningMap } from './components/LearningMap';
import { TheoryScreen } from './components/TheoryScreen';
import { ExerciseScreen } from './components/ExerciseScreen';
import { ResultsScreen } from './components/ResultsScreen';
import { UnitSkipExamScreen } from './components/UnitSkipExamScreen';
import { FormulaDrawer } from './components/FormulaDrawer';
import { TheoryDrawer } from './components/TheoryDrawer';
import { TeacherModeModal } from './components/TeacherModeModal';

type ViewMode = 'map' | 'theory' | 'exercise' | 'results' | 'skip-exam';

export default function App() {
  const {
    progress,
    recordAnswer,
    completeLevel,
    unlockUnitByExam,
    setTeacherUnlockAll,
    resetProgress,
    checkLevelUnlocked,
  } = useProgress();

  const [view, setView] = useState<ViewMode>('map');
  const [activeLevelId, setActiveLevelId] = useState<number>(1);
  const [skipExamUnitId, setSkipExamUnitId] = useState<number | null>(null);
  const [lastResult, setLastResult] = useState<SessionResult | null>(null);
  const [formulaOpen, setFormulaOpen] = useState(false);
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
    setView('map');
    setTheoryDrawerOpen(false);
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

  const handleResetStudentProgress = () => {
    resetProgress();
    setView('map');
    setActiveLevelId(1);
    setSkipExamUnitId(null);
    setLastResult(null);
    setTheoryDrawerOpen(false);
  };

  const nextLevel = getLevelById(activeLevel.id + 1);

  return (
    <div className="min-h-screen bg-white text-[#171E12] flex flex-col">
      <TopBar
        progress={progress}
        onGoHome={handleGoHome}
        onOpenTeacherMode={() => setTeacherOpen(true)}
      />

      <div className="flex-1">
        {view === 'map' && (
          <LearningMap
            progress={progress}
            onSelectLevel={handleSelectLevel}
            onStartUnitSkipExam={handleStartUnitSkipExam}
            onDisableTeacherUnlock={() => setTeacherUnlockAll(false)}
            onOpenFormula={() => setFormulaOpen(true)}
          />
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
            onPassExam={(unitId) => unlockUnitByExam(unitId)}
            onGoToUnlockedUnit={(firstLevelId) => {
              setActiveLevelId(firstLevelId);
              setView('theory');
              scrollToTop();
            }}
          />
        )}
      </div>

      {/* Quick Formula Sheet Drawer */}
      <FormulaDrawer
        open={formulaOpen}
        onClose={() => setFormulaOpen(false)}
        activeUnitId={
          view === 'skip-exam' && skipExamUnit
            ? skipExamUnit.id
            : view !== 'map'
              ? activeLevel.unitId
              : undefined
        }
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
        teacherUnlockAll={progress.teacherUnlockAll}
        onToggleTeacherUnlockAll={setTeacherUnlockAll}
        onResetStudentProgress={handleResetStudentProgress}
      />
    </div>
  );
}
