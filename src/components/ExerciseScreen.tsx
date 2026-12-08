import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  BookText,
  CheckCircle2,
  CircuitBoard,
  Flame,
  Lightbulb,
  RotateCcw,
  X,
  XCircle,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { shuffleMultipleChoiceExercise } from '../data/curriculum';
import { ElectricalUnit, Level, LevelSessionProgress, Unit } from '../types/circuit';
import { ELECTRICAL_UNITS, validateNumericAnswer } from '../utils/storage';
import { CircuitDiagram } from './CircuitDiagram';
import { Formula, SafeMathLine } from './Formula';
import { Mascota } from './Mascota';
import { MathText } from './MathText';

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
  onAnswerOutcome: (outcome: { isCorrect: boolean; attempt: 1 | 2 }) => number;
  onCompleteLevel: (summary: {
    correctCount: number;
    errorCount: number;
    firstTryCount: number;
    sessionXp: number;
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
    () => level.exercises.map(shuffleMultipleChoiceExercise),
    [level.id, level.exercises]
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
  const [lastXpAwarded, setLastXpAwarded] = useState(0);

  // Session tallies
  const [correctCount, setCorrectCount] = useState(initialSession?.correctCount ?? 0);
  const [errorCount, setErrorCount] = useState(initialSession?.errorCount ?? 0);
  const [firstTryCount, setFirstTryCount] = useState(initialSession?.firstTryCount ?? 0);
  const [sessionXp, setSessionXp] = useState(initialSession?.sessionXp ?? 0);

  const numericInputRef = useRef<HTMLInputElement | null>(null);
  const isInitialMountRef = useRef(true);
  const exercise = exercises[exerciseIndex];
  const totalExercises = exercises.length;
  const isLocked = sheetState !== 'idle';

  useEffect(() => {
    if (isInitialMountRef.current) {
      isInitialMountRef.current = false;
      if (exercise.kind === 'numeric') {
        setTimeout(() => numericInputRef.current?.focus(), 120);
      }
      return;
    }
    setAttempt(1);
    setSelectedOption(null);
    setNumericValue('');
    setSelectedUnit(null);
    setWrongUnitHint(false);
    setFormatError(null);
    setSheetState('idle');
    setLastXpAwarded(0);
    if (exercise.kind === 'numeric') {
      setTimeout(() => numericInputRef.current?.focus(), 120);
    }
  }, [exerciseIndex, exercise.kind]);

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
      const gained = onAnswerOutcome({ isCorrect: true, attempt });
      const nextCorrect = correctCount + 1;
      const nextFirstTry = attempt === 1 ? firstTryCount + 1 : firstTryCount;
      const nextSessionXp = sessionXp + gained;
      setCorrectCount(nextCorrect);
      setFirstTryCount(nextFirstTry);
      setSessionXp(nextSessionXp);
      setLastXpAwarded(gained);
      setSheetState('correct');
      if (exerciseIndex + 1 < totalExercises) {
        onSaveSessionProgress({
          levelId: level.id,
          exerciseIndex: exerciseIndex + 1,
          attempt: 1,
          correctCount: nextCorrect,
          errorCount,
          firstTryCount: nextFirstTry,
          sessionXp: nextSessionXp,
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
        sessionXp,
        updatedAt: new Date().toISOString(),
      });
    } else {
      onAnswerOutcome({ isCorrect: false, attempt: 2 });
      const nextErrors = errorCount + 1;
      setErrorCount(nextErrors);
      setLastXpAwarded(0);
      setSheetState('solution');
      if (exerciseIndex + 1 < totalExercises) {
        onSaveSessionProgress({
          levelId: level.id,
          exerciseIndex: exerciseIndex + 1,
          attempt: 1,
          correctCount,
          errorCount: nextErrors,
          firstTryCount,
          sessionXp,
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
      setTimeout(() => numericInputRef.current?.focus(), 100);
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
    setLastXpAwarded(0);
    if (exerciseIndex + 1 < totalExercises) {
      setExerciseIndex((idx) => idx + 1);
    } else {
      onCompleteLevel({
        correctCount,
        errorCount,
        firstTryCount,
        sessionXp,
      });
    }
  };

  // Keyboard shortcuts for desktop speed: A/B/C/D or 1/2/3/4 on multiple-choice, Enter to advance
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      const isTyping =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable;

      // Ignore if a modal/drawer dialog is open on top
      if (document.querySelector('[role="dialog"]')) return;

      if (exercise.kind === 'multiple-choice' && sheetState === 'idle' && !isTyping) {
        const key = e.key.toUpperCase();
        const keyMap: Record<string, 'A' | 'B' | 'C' | 'D'> = {
          A: 'A',
          B: 'B',
          C: 'C',
          D: 'D',
          '1': 'A',
          '2': 'B',
          '3': 'C',
          '4': 'D',
        };
        if (keyMap[key]) {
          e.preventDefault();
          setSelectedOption(keyMap[key]);
          return;
        }
      }

      if (e.key === 'Enter' && !isTyping) {
        if (sheetState === 'idle' && canSubmit) {
          e.preventDefault();
          handleCheck();
        } else if (sheetState === 'hint') {
          e.preventDefault();
          handleRetrySecondAttempt();
        } else if (sheetState === 'correct' || sheetState === 'solution') {
          e.preventDefault();
          handleContinue();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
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
        {/* Session Progress Header */}
        <div className="flex items-center gap-2.5 sm:gap-3.5">
          <button
            type="button"
            onClick={onExit}
            aria-label="Salir al mapa"
            className="w-10 h-10 rounded-2xl hover:bg-[#EEF4E8] text-[#6F7B64] hover:text-[#171E12] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Segmented Progress Bar */}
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

        {/* Question Card */}
        <motion.section
          key={exercise.id}
          initial={{ opacity: 0, x: 14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.2 }}
          className="duo-card p-5 sm:p-8 space-y-6"
        >
          {/* Quiet unboxed metadata line */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 font-semibold">
            <span>
              Unidad {unit.id} · Nivel {level.id}: {level.title}
            </span>
            <span>
              {exercise.kind === 'multiple-choice'
                ? `Opción múltiple · Teclas A–D · Intento ${attempt}/2`
                : `Intento ${attempt}/2`}
            </span>
          </div>

          <h1 className="font-display text-lg sm:text-xl font-extrabold text-[#171E12] leading-snug">
            <MathText text={exercise.prompt} />
          </h1>

          {/* Responsive ANSI/IEEE SVG Diagram with Zoom */}
          <CircuitDiagram spec={exercise.diagram} />

          {/* Interactive Answer Input */}
          <form onSubmit={handleFormSubmit} className="space-y-4">
            {exercise.kind === 'multiple-choice' ? (
              <div
                className="grid grid-cols-1 gap-3"
                role="radiogroup"
                aria-label="Opciones de respuesta"
              >
                {exercise.options.map((opt) => {
                  const isSelected = selectedOption === opt.id;
                  const showCorrectHighlight =
                    (sheetState === 'correct' || sheetState === 'solution') &&
                    opt.id === exercise.correctOptionId;
                  const showWrongHighlight =
                    (sheetState === 'hint' || sheetState === 'solution') &&
                    isSelected &&
                    opt.id !== exercise.correctOptionId;

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={isLocked}
                      onClick={() => setSelectedOption(opt.id)}
                      className={`w-full text-left rounded-[16px] border-2 border-b-4 px-4 sm:px-5 py-3.5 sm:py-4 flex items-center gap-3.5 transition-all min-h-[56px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1CB0F6] ${
                        showCorrectHighlight
                          ? 'bg-[#D7FFB8]/75 border-[#58CC02] text-[#1E5000]'
                          : showWrongHighlight
                            ? 'bg-[#FFDFE0]/80 border-[#FF4B4B] text-[#93000A]'
                            : isSelected
                              ? 'bg-[#D2ECFF]/65 border-[#1CB0F6] text-[#004B73]'
                              : 'bg-white border-[#E5E7EB] hover:bg-[#F7F9F5] hover:border-[#DAE7CC] text-[#171E12]'
                      } ${
                        isLocked
                          ? 'cursor-default'
                          : 'cursor-pointer active:border-b-2 active:translate-y-[2px]'
                      }`}
                    >
                      <span
                        className={`w-8 h-8 rounded-xl border-2 font-mono text-xs font-bold flex items-center justify-center shrink-0 transition-colors ${
                          showCorrectHighlight
                            ? 'bg-[#58CC02] border-[#46A302] text-white'
                            : showWrongHighlight
                              ? 'bg-[#FF4B4B] border-[#EA2B2B] text-white'
                              : isSelected
                                ? 'bg-[#1CB0F6] border-[#1899D6] text-white'
                                : 'bg-[#F7F9F5] border-[#E5E7EB] text-[#3F4A36]'
                        }`}
                      >
                        {opt.id}
                      </span>
                      <span className="text-sm sm:text-base font-medium leading-snug">
                        <MathText text={opt.text} />
                      </span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="space-y-2.5">
                <label
                  htmlFor="numeric-answer-input"
                  className="block font-display text-sm font-extrabold text-slate-900"
                >
                  Respuesta
                </label>

                <div className="flex flex-col md:flex-row md:items-center gap-2.5">
                  <input
                    ref={numericInputRef}
                    id="numeric-answer-input"
                    type="text"
                    inputMode="decimal"
                    autoComplete="off"
                    disabled={isLocked}
                    value={numericValue}
                    onChange={(e) => {
                      setNumericValue(e.target.value);
                      if (formatError) setFormatError(null);
                    }}
                    placeholder="Ingresa el valor"
                    className={`w-full md:flex-1 md:min-w-0 h-12 rounded-[16px] border-2 px-4 font-mono text-lg font-bold tabular-nums text-slate-900 placeholder:font-sans placeholder:text-base placeholder:font-medium placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all ${
                      sheetState === 'correct'
                        ? 'bg-emerald-50 border-emerald-500 focus:ring-emerald-500/30'
                        : sheetState === 'hint'
                          ? 'bg-amber-50 border-amber-500 focus:ring-amber-500/30'
                          : sheetState === 'solution'
                            ? 'bg-red-50 border-red-500 focus:ring-red-500/30'
                            : 'bg-white border-stone-200 focus:border-sky-500 focus:ring-sky-500/20'
                    }`}
                  />

                  {/* Neutral unit picker — does NOT reveal the expected unit */}
                  <div
                    className="grid grid-cols-4 gap-2 w-full md:flex md:w-auto md:items-center md:gap-1.5 md:shrink-0"
                    role="radiogroup"
                    aria-label="Selecciona la unidad de tu respuesta"
                  >
                    {ELECTRICAL_UNITS.map((u) => {
                      const active = selectedUnit === u;
                      return (
                        <button
                          key={u}
                          type="button"
                          disabled={isLocked}
                          onClick={() => {
                            setSelectedUnit(active ? null : u);
                            if (formatError) setFormatError(null);
                          }}
                          aria-pressed={active}
                          className={`h-12 md:min-w-[48px] px-3 rounded-[16px] border-2 font-mono text-base font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 flex items-center justify-center ${
                            active
                              ? 'bg-sky-500 border-sky-600 text-white'
                              : 'bg-white border-stone-200 hover:bg-stone-100 text-slate-700'
                          } ${isLocked ? 'cursor-default opacity-80' : 'cursor-pointer'}`}
                        >
                          <Formula
                            tex={u === 'Ω' ? '\\Omega' : `\\text{${u}}`}
                            size="sm"
                          />
                        </button>
                      );
                    })}
                  </div>

                  {/* Desktop inline submit button aligned to right edge */}
                  {sheetState === 'idle' && (
                    <button
                      type="submit"
                      disabled={!canSubmit}
                      className={`hidden md:inline-flex shrink-0 h-12 px-6 items-center justify-center text-sm sm:text-base ${
                        canSubmit
                          ? 'duo-btn-green cursor-pointer'
                          : 'rounded-[16px] font-display font-extrabold bg-[#E5E7EB] text-[#6F7B64] border-2 border-[#D1D5DB] cursor-not-allowed'
                      }`}
                    >
                      Enviar
                    </button>
                  )}
                </div>

                {/* Mobile full-width submit button */}
                {sheetState === 'idle' && (
                  <div className="pt-1 md:hidden">
                    <button
                      type="submit"
                      disabled={!canSubmit}
                      className={`w-full h-12 px-6 text-sm inline-flex items-center justify-center ${
                        canSubmit
                          ? 'duo-btn-green cursor-pointer'
                          : 'rounded-[16px] font-display font-extrabold bg-[#E5E7EB] text-[#6F7B64] border-2 border-[#D1D5DB] cursor-not-allowed'
                      }`}
                    >
                      Enviar
                    </button>
                  </div>
                )}

                {formatError ? (
                  <p className="text-xs font-semibold text-red-700 flex items-center gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    {formatError}
                  </p>
                ) : (
                  <p className="text-xs text-slate-500">
                    Solo acepta hasta 2 decimales (punto o coma). Elige o escribe la unidad.
                  </p>
                )}
              </div>
            )}

            {/* Inline Primary Check Button for Multiple Choice (hidden while Bottom Sheet is active) */}
            {exercise.kind === 'multiple-choice' && sheetState === 'idle' && (
              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  disabled={!canSubmit}
                  className={`w-full sm:w-auto h-12 px-8 text-sm sm:text-base inline-flex items-center justify-center ${
                    canSubmit
                      ? 'duo-btn-green cursor-pointer'
                      : 'rounded-[16px] font-display font-extrabold bg-[#E5E7EB] text-[#6F7B64] border-2 border-[#D1D5DB] cursor-not-allowed'
                  }`}
                >
                  Enviar
                </button>
              </div>
            )}
          </form>
        </motion.section>
      </div>

      {/* Tactile Duolingo-style Feedback Bottom Sheet */}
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
            className={`fixed bottom-0 inset-x-0 z-40 border-t-2 shadow-2xl rounded-t-[24px] max-h-[70dvh] overflow-y-auto md:max-h-none md:overflow-visible ${
              sheetState === 'correct'
                ? 'bg-[#D7FFB8] border-[#58CC02]'
                : sheetState === 'hint'
                  ? 'bg-[#FFF5D6] border-[#FF9600]'
                  : 'bg-[#FFDFE0] border-[#FF4B4B]'
            }`}
          >
            <div className="max-w-3xl mx-auto px-5 sm:px-8 pt-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] sm:py-6">
              {/* CORRECT STATE */}
              {sheetState === 'correct' && (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <Mascota pose="acierto" size="sm" />
                    <div className="space-y-1">
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <CheckCircle2 className="w-5 h-5 text-[#2B6C00] shrink-0" />
                        <h2 className="font-display text-lg font-black text-[#1E5000]">
                          {attempt === 1
                            ? '¡Correcto!'
                            : '¡Correcto en el 2.º intento!'}
                        </h2>
                        <span className="font-mono text-xs font-bold text-[#2B6C00] tabular-nums">
                          +{lastXpAwarded} XP
                        </span>
                      </div>
                      <p className="text-sm text-[#1E5000]">
                        Respuesta:{' '}
                        <strong className="font-semibold">
                          <MathText text={sheetExercise.correctAnswerDisplay} />
                        </strong>
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleContinue}
                    autoFocus
                    className="duo-btn-green w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm sm:text-base shrink-0 cursor-pointer"
                  >
                    <span>
                      {exerciseIndex + 1 === totalExercises ? 'Ver resultados' : 'Continuar'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* 1ST ERROR: AMBER HINT STATE */}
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

              {/* 2ND ERROR: RED STEP-BY-STEP SOLUTION STATE */}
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
