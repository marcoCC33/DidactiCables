import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  CircuitBoard,
  FastForward,
  Map,
  RotateCcw,
  X,
  XCircle,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { buildUnitSkipExamQuestions, shuffleMultipleChoiceExercise } from '../data/curriculum';
import { ElectricalUnit, Unit } from '../types/circuit';
import { ELECTRICAL_UNITS, validateNumericAnswer } from '../utils/storage';
import { CircuitDiagram } from './CircuitDiagram';
import { Formula } from './Formula';
import { MathText } from './MathText';

interface UnitSkipExamScreenProps {
  targetUnit: Unit;
  onExit: () => void;
  onOpenFormula: () => void;
  onOpenSymbols: () => void;
  onPassExam: (targetUnitId: number) => void;
  onGoToUnlockedUnit: (firstLevelId: number) => void;
}

type ExamSheetState = 'idle' | 'correct' | 'wrong';

export const UnitSkipExamScreen: React.FC<UnitSkipExamScreenProps> = ({
  targetUnit,
  onExit,
  onOpenFormula,
  onOpenSymbols,
  onPassExam,
  onGoToUnlockedUnit,
}) => {
  const questions = useMemo(
    () => buildUnitSkipExamQuestions(targetUnit.id).map(shuffleMultipleChoiceExercise),
    [targetUnit.id]
  );
  const totalQuestions = questions.length;
  const requiredToPass = Math.ceil(totalQuestions * 0.75);

  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [numericValue, setNumericValue] = useState('');
  const [selectedUnit, setSelectedUnit] = useState<ElectricalUnit | null>(null);
  const [formatError, setFormatError] = useState<string | null>(null);
  const [sheetState, setSheetState] = useState<ExamSheetState>('idle');
  const [sheetExercise, setSheetExercise] = useState(questions[0]);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const numericInputRef = useRef<HTMLInputElement | null>(null);
  const exercise = questions[questionIndex];
  const isLocked = sheetState !== 'idle';

  useEffect(() => {
    setSelectedOption(null);
    setNumericValue('');
    setSelectedUnit(null);
    setFormatError(null);
    setSheetState('idle');
    if (exercise?.kind === 'numeric') {
      setTimeout(() => numericInputRef.current?.focus(), 120);
    }
  }, [questionIndex, exercise?.kind]);

  const canSubmit =
    Boolean(exercise) &&
    !isLocked &&
    (exercise?.kind === 'multiple-choice'
      ? selectedOption !== null
      : numericValue.trim().length > 0);

  const handleCheck = () => {
    if (!canSubmit || !exercise) return;
    setFormatError(null);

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
    }

    setSheetExercise(exercise);
    if (isCorrect) {
      setCorrectCount((c) => c + 1);
      setSheetState('correct');
    } else {
      setSheetState('wrong');
    }
  };

  const handleContinue = () => {
    setSheetState('idle');
    setSelectedOption(null);
    setNumericValue('');
    setSelectedUnit(null);
    setFormatError(null);
    if (questionIndex + 1 < totalQuestions) {
      setQuestionIndex((idx) => idx + 1);
    } else {
      if (correctCount >= requiredToPass) {
        onPassExam(targetUnit.id);
      }
      setFinished(true);
    }
  };

  // Keyboard shortcuts
  useEffect(() => {
    if (finished || !exercise) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      const isTyping =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable;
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
        } else if (sheetState !== 'idle') {
          e.preventDefault();
          handleContinue();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  if (!exercise && !finished) {
    return null;
  }

  const passed = correctCount >= requiredToPass;
  const scorePercent =
    totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

  const handleRestart = () => {
    setQuestionIndex(0);
    setCorrectCount(0);
    setFinished(false);
    setSheetState('idle');
    setSelectedOption(null);
    setNumericValue('');
    setFormatError(null);
  };

  if (finished) {
    const firstLevel = targetUnit.levels[0];
    return (
      <motion.main
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.22 }}
        className="max-w-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12"
      >
        <section className="duo-card p-6 sm:p-10 text-center space-y-6">
          <div className="flex flex-col items-center space-y-3">
            <div
              className={`w-20 h-20 rounded-3xl border-2 border-b-4 flex items-center justify-center ${
                passed
                  ? 'bg-[#D7FFB8] border-[#58CC02] text-[#2B6C00]'
                  : 'bg-[#FFF5D6] border-[#FF9600] text-[#8A4F00]'
              }`}
            >
              {passed ? (
                <Award className="w-10 h-10" strokeWidth={2.2} />
              ) : (
                <RotateCcw className="w-9 h-9" strokeWidth={2.2} />
              )}
            </div>

            <p
              className={`font-display text-xs font-extrabold ${
                passed ? 'text-[#2B6C00]' : 'text-[#8A4F00]'
              }`}
            >
              Examen de ubicación · Unidad {targetUnit.id}: {targetUnit.title}
            </p>

            <h1 className="font-display text-2xl sm:text-[32px] font-black text-[#171E12]">
              {passed
                ? `¡Unidad ${targetUnit.id} desbloqueada!`
                : 'Aún necesitas reforzar unidades anteriores'}
            </h1>

            <p className="text-sm sm:text-base text-[#3F4A36] max-w-md">
              {passed
                ? `Demostraste dominio de los temas previos (+60 XP). Ya puedes iniciar el Nivel ${firstLevel.id} y consultar las unidades anteriores cuando gustes.`
                : `Obtuviste ${correctCount} de ${totalQuestions} aciertos. Se requieren al menos ${requiredToPass} aciertos (75%) para saltar directamente a la Unidad ${targetUnit.id}.`}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 max-w-md mx-auto text-left">
            <div className="rounded-2xl bg-[#F7F9F5] border-2 border-[#E5E7EB] p-4">
              <span className="font-display text-xs font-bold text-[#6F7B64] block">Puntaje</span>
              <span className="mt-1 font-mono text-2xl font-bold text-[#171E12] tabular-nums block">
                {scorePercent}%
              </span>
            </div>
            <div className="rounded-2xl bg-[#D7FFB8]/70 border-2 border-[#58CC02]/50 p-4">
              <span className="font-display text-xs font-bold text-[#1E5000] block">Aciertos</span>
              <span className="mt-1 font-mono text-2xl font-bold text-[#1E5000] tabular-nums block">
                {correctCount}/{totalQuestions}
              </span>
            </div>
            <div className="rounded-2xl bg-[#D2ECFF]/65 border-2 border-[#1CB0F6]/50 p-4">
              <span className="font-display text-xs font-bold text-[#004B73] block">Mínimo</span>
              <span className="mt-1 font-mono text-2xl font-bold text-[#004B73] tabular-nums block">
                {requiredToPass}/{totalQuestions}
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            {passed && firstLevel ? (
              <button
                type="button"
                onClick={() => onGoToUnlockedUnit(firstLevel.id)}
                className="duo-btn-green w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm sm:text-base cursor-pointer"
              >
                <span>Ir al Nivel {firstLevel.id}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleRestart}
                className="duo-btn-amber w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm sm:text-base cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reintentar examen</span>
              </button>
            )}

            <button
              type="button"
              onClick={onExit}
              className="duo-btn-surface w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base text-[#3F4A36] cursor-pointer"
            >
              <Map className="w-4 h-4" />
              <span>Volver al Mapa</span>
            </button>
          </div>
        </section>
      </motion.main>
    );
  }

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (sheetState === 'idle') {
      handleCheck();
    } else {
      handleContinue();
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col justify-between pb-44 sm:pb-48">
      <div className="max-w-3xl w-full mx-auto px-4 sm:px-6 pt-5 sm:pt-8 space-y-6">
        {/* Exam Header */}
        <div className="flex items-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={onExit}
            aria-label="Cancelar examen y volver al mapa"
            className="w-10 h-10 rounded-2xl hover:bg-[#EEF4E8] text-[#6F7B64] hover:text-[#171E12] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div
            className="flex-1 flex items-center gap-1.5"
            aria-label={`Pregunta ${questionIndex + 1} de ${totalQuestions}`}
          >
            {questions.map((item, idx) => {
              const isDone =
                idx < questionIndex || (idx === questionIndex && sheetState !== 'idle');
              const isActive = idx === questionIndex && sheetState === 'idle';
              return (
                <div
                  key={item.id}
                  className={`h-3 flex-1 rounded-full transition-colors duration-200 ${
                    isDone ? 'bg-[#FF9600]' : isActive ? 'bg-[#1CB0F6]' : 'bg-[#E5E7EB]'
                  }`}
                />
              );
            })}
          </div>

          <span className="font-mono text-xs sm:text-sm font-bold text-[#3F4A36] tabular-nums whitespace-nowrap shrink-0">
            {questionIndex + 1}/{totalQuestions}
          </span>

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

        {/* Context Banner */}
        <div className="rounded-2xl bg-[#FFF5D6] border-2 border-[#FF9600] px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-[#663800]">
          <span className="inline-flex items-center gap-2 font-display font-extrabold">
            <FastForward className="w-4 h-4 text-[#FF9600] shrink-0" />
            Examen para saltar a Unidad {targetUnit.id}: {targetUnit.title}
          </span>
          <span className="text-xs text-[#8A4F00] font-semibold">
            1 intento por reactivo · Apruebas con {requiredToPass}/{totalQuestions}
          </span>
        </div>

        {/* Question Card */}
        <motion.section
          key={exercise.id}
          initial={{ opacity: 0, x: 14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.2 }}
          className="duo-card p-5 sm:p-8 space-y-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 font-semibold">
            <span>Evaluación de Nivel {exercise.levelId}</span>
            {exercise.kind === 'multiple-choice' && (
              <span>Opción múltiple · Teclas A–D</span>
            )}
          </div>

          <h1 className="font-display text-lg sm:text-xl font-extrabold text-[#171E12] leading-snug">
            <MathText text={exercise.prompt} />
          </h1>

          <CircuitDiagram spec={exercise.diagram} />

          <form onSubmit={handleFormSubmit} className="space-y-4">
            {exercise.kind === 'multiple-choice' ? (
              <div className="grid grid-cols-1 gap-3" role="radiogroup">
                {exercise.options.map((opt) => {
                  const isSelected = selectedOption === opt.id;
                  const showCorrect =
                    sheetState !== 'idle' && opt.id === exercise.correctOptionId;
                  const showWrong =
                    sheetState === 'wrong' &&
                    isSelected &&
                    opt.id !== exercise.correctOptionId;

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={isLocked}
                      onClick={() => setSelectedOption(opt.id)}
                      className={`w-full text-left rounded-[16px] border-2 border-b-4 px-4 sm:px-5 py-3.5 sm:py-4 flex items-center gap-3.5 transition-all min-h-[56px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1CB0F6] ${
                        showCorrect
                          ? 'bg-[#D7FFB8]/75 border-[#58CC02] text-[#1E5000]'
                          : showWrong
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
                          showCorrect
                            ? 'bg-[#58CC02] border-[#46A302] text-white'
                            : showWrong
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
                  htmlFor="exam-numeric-input"
                  className="block font-display text-sm font-extrabold text-slate-900"
                >
                  Respuesta
                </label>

                <div className="flex flex-col md:flex-row md:items-center gap-2.5">
                  <input
                    ref={numericInputRef}
                    id="exam-numeric-input"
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
                        ? 'bg-emerald-50 border-emerald-500'
                        : sheetState === 'wrong'
                          ? 'bg-red-50 border-red-500'
                          : 'bg-white border-stone-200 focus:border-sky-500 focus:ring-sky-500/20'
                    }`}
                  />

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

      {/* Bottom Sheet Feedback */}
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
                : 'bg-[#FFDFE0] border-[#FF4B4B]'
            }`}
          >
            <div className="max-w-3xl mx-auto px-5 sm:px-8 pt-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] sm:py-6">
              {sheetState === 'correct' ? (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <span className="w-11 h-11 rounded-2xl bg-[#58CC02] border-2 border-[#46A302] text-white flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-6 h-6" />
                    </span>
                    <div className="space-y-1">
                      <h2 className="font-display text-lg font-black text-[#1E5000]">
                        ¡Correcto!
                      </h2>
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
                      {questionIndex + 1 === totalQuestions ? 'Ver resultado' : 'Siguiente'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <span className="w-11 h-11 rounded-2xl bg-[#FF4B4B] border-2 border-[#EA2B2B] text-white flex items-center justify-center shrink-0">
                      <XCircle className="w-6 h-6" />
                    </span>
                    <div className="space-y-1.5">
                      <h2 className="font-display text-lg font-black text-[#93000A]">
                        Respuesta correcta:{' '}
                        <span className="font-sans font-semibold">
                          <MathText text={sheetExercise.correctAnswerDisplay} />
                        </span>
                      </h2>
                      <ol className="space-y-1 text-sm text-[#93000A] list-decimal list-inside">
                        {sheetExercise.solutionSteps.map((step, i) => (
                          <li key={i} className="leading-snug">
                            <MathText text={step} />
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
                      {questionIndex + 1 === totalQuestions ? 'Ver resultado' : 'Siguiente'}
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
