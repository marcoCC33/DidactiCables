import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  BookText,
  CheckCircle2,
  ChevronDown,
  CircuitBoard,
  Flame,
  Lightbulb,
  RotateCcw,
  X,
  XCircle,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { shuffleMultipleChoiceExercise } from '../domain/curriculum/shuffle';
import { validateNumericAnswer } from '../domain/math/answerValidator';
import { useExerciseKeyboard } from '../hooks/useExerciseKeyboard';
import { ElectricalUnit, Level, LevelSessionProgress, Unit } from '../types/circuit';
import { Button } from './atoms';
import { CircuitDiagram } from './CircuitDiagram';
import { SafeMathLine } from './Formula';
import { Mascota } from './Mascota';
import { MathText } from './MathText';
import { MultipleChoiceInput, NumericUnitInput } from './molecules';

interface ExerciseScreenProps {
  unit: Unit;
  level: Level;
  currentStreak: number;
  initialSession?: LevelSessionProgress;
  onExit: () => void;
  onOpenFormula: () => void;
  onOpenTheory: () => void;
  onOpenSymbols: () => void;
  onSaveSessionProgress: (session: LevelSessionProgress) => void;
  onAnswerOutcome: (outcome: { isCorrect: boolean }) => void;
  onCompleteLevel: (summary: {
    correctCount: number;
    errorCount: number;
    firstTryCount: number;
  }) => void;
}

type SheetState = 'idle' | 'correct' | 'hint' | 'solution';

export const ExerciseScreen: React.FC<ExerciseScreenProps> = ({
  unit,
  level,
  currentStreak,
  initialSession,
  onExit,
  onOpenFormula,
  onOpenTheory,
  onOpenSymbols,
  onSaveSessionProgress,
  onAnswerOutcome,
  onCompleteLevel,
}) => {
  const exercises = useMemo(
    () => level.exercises.map((ex) => shuffleMultipleChoiceExercise(ex)),
    [level.exercises]
  );

  const safeInitialIndex =
    initialSession &&
    initialSession.exerciseIndex >= 0 &&
    initialSession.exerciseIndex < exercises.length
      ? initialSession.exerciseIndex
      : 0;

  const [exerciseIndex, setExerciseIndex] = useState(safeInitialIndex);
  const [attempt, setAttempt] = useState<1 | 2>(initialSession?.attempt === 2 ? 2 : 1);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [numericValue, setNumericValue] = useState('');
  const [selectedUnit, setSelectedUnit] = useState<ElectricalUnit | null>(null);
  const [wrongUnitHint, setWrongUnitHint] = useState(false);
  const [formatError, setFormatError] = useState<string | null>(null);
  const [sheetState, setSheetState] = useState<SheetState>('idle');
  const [sheetExercise, setSheetExercise] = useState(exercises[safeInitialIndex]);

  const [correctCount, setCorrectCount] = useState(initialSession?.correctCount ?? 0);
  const [errorCount, setErrorCount] = useState(initialSession?.errorCount ?? 0);
  const [firstTryCount, setFirstTryCount] = useState(initialSession?.firstTryCount ?? 0);

  const numericInputRef = useRef<HTMLInputElement | null>(null);
  const focusTimerRef = useRef<number | null>(null);
  const exercise = exercises[exerciseIndex];
  const totalExercises = exercises.length;
  const isLocked = sheetState !== 'idle';

  useEffect(() => {
    return () => {
      if (focusTimerRef.current !== null) {
        window.clearTimeout(focusTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!exercise.id || exercise.kind !== 'numeric') return;
    const timerId = window.setTimeout(() => numericInputRef.current?.focus(), 120);
    return () => window.clearTimeout(timerId);
  }, [exercise.id, exercise.kind]);

  const canSubmit =
    !isLocked &&
    (exercise.kind === 'multiple-choice'
      ? selectedOption !== null
      : numericValue.trim().length > 0);

  const handleCheck = () => {
    if (!canSubmit) return;
    setFormatError(null);
    setWrongUnitHint(false);

    let isCorrect = false;

    if (exercise.kind === 'multiple-choice') {
      isCorrect = selectedOption === exercise.correctOptionId;
    } else {
      const validation = validateNumericAnswer(
        numericValue,
        exercise.exactValue,
        0.03,
        exercise.unit,
        selectedUnit
      );
      if (!validation.validFormat) {
        setFormatError(
          validation.errorMessage ||
            'Ingresa un valor numérico válido (máximo 2 decimales).'
        );
        return;
      }
      isCorrect = validation.isCorrect;
      if (validation.wrongUnitOnly) {
        setWrongUnitHint(true);
      }
    }

    setSheetExercise(exercise);
    if (isCorrect) {
      onAnswerOutcome({ isCorrect: true });
      const nextCorrect = correctCount + 1;
      const nextFirstTry = attempt === 1 ? firstTryCount + 1 : firstTryCount;
      setCorrectCount(nextCorrect);
      setFirstTryCount(nextFirstTry);
      setSheetState('correct');
      if (exerciseIndex + 1 < totalExercises) {
        onSaveSessionProgress({
          levelId: level.id,
          exerciseIndex: exerciseIndex + 1,
          attempt: 1,
          correctCount: nextCorrect,
          errorCount,
          firstTryCount: nextFirstTry,
          updatedAt: new Date().toISOString(),
        });
      }
    } else if (attempt === 1) {
      setSheetState('hint');
      onSaveSessionProgress({
        levelId: level.id,
        exerciseIndex,
        attempt: 2,
        correctCount,
        errorCount,
        firstTryCount,
        updatedAt: new Date().toISOString(),
      });
    } else {
      onAnswerOutcome({ isCorrect: false });
      const nextErrors = errorCount + 1;
      setErrorCount(nextErrors);
      setSheetState('solution');
      if (exerciseIndex + 1 < totalExercises) {
        onSaveSessionProgress({
          levelId: level.id,
          exerciseIndex: exerciseIndex + 1,
          attempt: 1,
          correctCount,
          errorCount: nextErrors,
          firstTryCount,
          updatedAt: new Date().toISOString(),
        });
      }
    }
  };

  const handleRetrySecondAttempt = () => {
    setAttempt(2);
    setSheetState('idle');
    setFormatError(null);
    if (exercise.kind === 'numeric') {
      if (!wrongUnitHint) {
        setNumericValue('');
      }
      setSelectedUnit(null);
      setWrongUnitHint(false);
      if (focusTimerRef.current !== null) {
        window.clearTimeout(focusTimerRef.current);
      }
      focusTimerRef.current = window.setTimeout(() => numericInputRef.current?.focus(), 100);
    } else {
      setSelectedOption(null);
    }
  };

  const handleContinue = () => {
    setSheetState('idle');
    setAttempt(1);
    setSelectedOption(null);
    setNumericValue('');
    setSelectedUnit(null);
    setWrongUnitHint(false);
    setFormatError(null);
    if (exerciseIndex + 1 < totalExercises) {
      setExerciseIndex((idx) => idx + 1);
    } else {
      onCompleteLevel({
        correctCount,
        errorCount,
        firstTryCount,
      });
    }
  };

  useExerciseKeyboard({
    exerciseKind: exercise.kind,
    isIdle: sheetState === 'idle',
    isHint: sheetState === 'hint',
    canSubmit,
    onSelectOption: (optId) => setSelectedOption(optId),
    onSubmit: handleCheck,
    onRetry: handleRetrySecondAttempt,
    onContinue: handleContinue,
  });

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (sheetState === 'idle') {
      handleCheck();
    } else if (sheetState === 'hint') {
      handleRetrySecondAttempt();
    } else {
      handleContinue();
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col justify-between pb-44 sm:pb-48">
      <div className="max-w-3xl w-full mx-auto px-4 sm:px-6 pt-5 sm:pt-8 space-y-6">
        <div className="flex items-center gap-2.5 sm:gap-3.5">
          <button
            type="button"
            onClick={onExit}
            aria-label="Salir al mapa"
            className="w-10 h-10 rounded-2xl hover:bg-[#EEF4E8] text-[#6F7B64] hover:text-[#171E12] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div
            className="flex-1 flex items-center gap-2"
            aria-label={`Ejercicio ${exerciseIndex + 1} de ${totalExercises}`}
          >
            {level.exercises.map((item, idx) => {
              const isDone =
                idx < exerciseIndex ||
                (idx === exerciseIndex &&
                  (sheetState === 'correct' || sheetState === 'solution'));
              const isActive = idx === exerciseIndex && sheetState === 'idle';
              const isHint = idx === exerciseIndex && sheetState === 'hint';
              return (
                <div
                  key={item.id}
                  className={`h-3 flex-1 rounded-full transition-colors duration-200 ${
                    isDone
                      ? 'bg-[#58CC02]'
                      : isHint
                        ? 'bg-[#FF9600]'
                        : isActive
                          ? 'bg-[#1CB0F6]'
                          : 'bg-[#E5E7EB]'
                  }`}
                />
              );
            })}
          </div>

          <span className="font-mono text-xs sm:text-sm font-bold text-[#3F4A36] tabular-nums whitespace-nowrap shrink-0">
            {exerciseIndex + 1}/{totalExercises}
          </span>

          <div
            className="hidden sm:flex items-center gap-1 text-sm font-mono font-bold text-[#FF9600] tabular-nums shrink-0"
            title="Racha actual"
          >
            <Flame className="w-4 h-4 fill-[#FF9600]" />
            <span>{currentStreak}</span>
          </div>

          <button
            type="button"
            onClick={onOpenTheory}
            aria-label="Ver resumen de teoría"
            title="Teoría"
            className="duo-btn-surface inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-2 text-xs sm:text-sm text-[#2B6C00] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <BookText className="w-4 h-4" />
            <span className="hidden sm:inline">Teoría</span>
          </button>

          <button
            type="button"
            onClick={onOpenSymbols}
            aria-label="Abrir guía de simbología"
            title="Símbolos"
            className="duo-btn-surface inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-2 text-xs sm:text-sm text-[#6D28D9] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <CircuitBoard className="w-4 h-4" />
            <span className="hidden sm:inline">Símbolos</span>
          </button>

          <button
            type="button"
            onClick={onOpenFormula}
            aria-label="Abrir formulario rápido"
            title="Formulario"
            className="duo-btn-surface inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-2 text-xs sm:text-sm text-[#006599] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <BookOpen className="w-4 h-4" />
            <span className="hidden sm:inline">Formulario</span>
          </button>
        </div>

        <motion.section
          key={exercise.id}
          initial={{ opacity: 0, x: 14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.2 }}
          className="duo-card p-5 sm:p-8 space-y-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 font-semibold">
            <span>
              Unidad {unit.id} · Nivel {level.id}: {level.title}
            </span>
            <span>
              {exercise.kind === 'multiple-choice'
                ? `Opción múltiple · Intento ${attempt}/2`
                : `Intento ${attempt}/2`}
            </span>
          </div>

          <h1 className="font-display text-lg sm:text-xl font-extrabold text-[#171E12] leading-snug">
            <MathText text={exercise.prompt} />
          </h1>

          <CircuitDiagram spec={exercise.diagram} />

          <form onSubmit={handleFormSubmit} className="space-y-4">
            {exercise.kind === 'multiple-choice' ? (
              <MultipleChoiceInput
                options={exercise.options}
                selectedOption={selectedOption}
                correctOptionId={exercise.correctOptionId}
                locked={isLocked}
                showCorrect={sheetState === 'correct' || sheetState === 'solution'}
                showWrong={sheetState === 'hint' || sheetState === 'solution'}
                onSelect={(optId) => setSelectedOption(optId)}
              />
            ) : (
              <NumericUnitInput
                inputId="numeric-answer-input"
                inputRef={numericInputRef}
                value={numericValue}
                selectedUnit={selectedUnit}
                locked={isLocked}
                feedbackTone={sheetState === 'solution' ? 'wrong' : sheetState}
                formatError={formatError}
                canSubmit={canSubmit}
                showSubmit={sheetState === 'idle'}
                onValueChange={(val) => {
                  setNumericValue(val);
                  if (formatError) setFormatError(null);
                }}
                onUnitChange={(unitVal) => {
                  setSelectedUnit(unitVal);
                  if (formatError) setFormatError(null);
                }}
              />
            )}

            {exercise.kind === 'multiple-choice' && sheetState === 'idle' && (
              <div className="pt-2 flex justify-end">
                <Button type="submit" disabled={!canSubmit} size="lg" className="w-full sm:w-auto h-12">
                  Enviar
                </Button>
              </div>
            )}
          </form>
        </motion.section>
      </div>

      <AnimatePresence>
        {sheetState !== 'idle' && (
          <motion.div
            key={sheetState}
            initial={{ y: '100%', opacity: 0.9 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.2, 0, 0, 1] }}
            role="status"
            aria-live="polite"
            className={`fixed bottom-0 inset-x-0 z-40 border-t-2 shadow-2xl rounded-t-[24px] max-h-[75dvh] overflow-y-auto ${
              sheetState === 'correct'
                ? 'bg-[#D7FFB8] border-[#58CC02]'
                : sheetState === 'hint'
                  ? 'bg-[#FFF5D6] border-[#FF9600]'
                  : 'bg-[#FFDFE0] border-[#FF4B4B]'
            }`}
          >
            <div className="max-w-3xl mx-auto px-5 sm:px-8 pt-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] sm:py-6">
              {sheetState === 'correct' && (
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <Mascota pose="acierto" size="sm" />
                    <div className="space-y-1">
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <CheckCircle2 className="w-5 h-5 text-[#2B6C00] shrink-0" />
                        <h2 className="font-display text-lg font-black text-[#1E5000]">
                          {attempt === 1
                            ? '¡Correcto!'
                            : '¡Correcto en el 2.º intento!'}
                        </h2>
                      </div>
                      <p className="text-sm text-[#1E5000]">
                        Respuesta:{' '}
                        <strong className="font-semibold">
                          <MathText text={sheetExercise.correctAnswerDisplay} />
                        </strong>
                      </p>
                      {sheetExercise.solutionSteps.length > 0 && (
                        <details key={sheetExercise.id} className="group pt-1">
                          <summary className="inline-flex items-center gap-1.5 text-xs font-display font-extrabold text-[#2B6C00] hover:text-[#1E5000] cursor-pointer list-none select-none [&::-webkit-details-marker]:hidden">
                            <ChevronDown className="w-4 h-4 transition-transform group-open:rotate-180" />
                            <span>Ver procedimiento</span>
                          </summary>
                          <ol className="mt-2 space-y-1 text-sm text-[#1E5000] list-decimal list-inside">
                            {sheetExercise.solutionSteps.map((step, i) => (
                              <li key={i} className="leading-snug">
                                <SafeMathLine text={step} />
                              </li>
                            ))}
                          </ol>
                        </details>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleContinue}
                    autoFocus
                    className="duo-btn-green w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm sm:text-base shrink-0 cursor-pointer self-end sm:self-center"
                  >
                    <span>
                      {exerciseIndex + 1 === totalExercises ? 'Ver resultados' : 'Continuar'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              {sheetState === 'hint' && (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <Mascota pose="pista" size="sm" />
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Lightbulb className="w-5 h-5 text-[#D97D00] shrink-0" />
                        <h2 className="font-display text-lg font-black text-[#663800]">
                          {wrongUnitHint
                            ? 'El número es correcto, ¡revisa la unidad!'
                            : 'Casi lo tienes · Pista para tu 2.º intento'}
                        </h2>
                      </div>
                      <p className="text-sm text-[#663800] leading-relaxed max-w-xl">
                        {wrongUnitHint
                          ? 'Tu cálculo numérico coincide, pero la unidad seleccionada no corresponde a la magnitud que pide el problema. Vuelve a intentarlo eligiendo la unidad adecuada.'
                          : <SafeMathLine text={sheetExercise.hint} />}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleRetrySecondAttempt}
                    autoFocus
                    className="duo-btn-amber w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm sm:text-base shrink-0 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Intentar de nuevo</span>
                  </button>
                </div>
              )}

              {sheetState === 'solution' && (
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <Mascota pose="error" size="sm" />
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2">
                        <XCircle className="w-5 h-5 text-[#EA2B2B] shrink-0" />
                        <h2 className="font-display text-lg font-black text-[#93000A]">
                          Respuesta correcta:{' '}
                          <span className="font-sans font-semibold">
                            <MathText text={sheetExercise.correctAnswerDisplay} />
                          </span>
                        </h2>
                      </div>
                      <p className="font-display text-xs font-extrabold text-[#BA1A1A]">
                        Veamos cómo se resuelve paso a paso:
                      </p>
                      <ol className="space-y-1 text-sm text-[#93000A] list-decimal list-inside">
                        {sheetExercise.solutionSteps.map((step, i) => (
                          <li key={i} className="leading-snug">
                            <SafeMathLine text={step} />
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleContinue}
                    autoFocus
                    className="duo-btn-red w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm sm:text-base shrink-0 cursor-pointer self-end sm:self-center"
                  >
                    <span>
                      {exerciseIndex + 1 === totalExercises ? 'Ver resultados' : 'Continuar'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
