import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  KeyRound,
  Lightbulb,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Unlock,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ALL_LEVELS, CURRICULUM } from '../data/curriculum';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { Unit } from '../types/circuit';
import { formatToleranceRange } from '../utils/storage';
import { CircuitDiagram } from './CircuitDiagram';
import { SafeMathLine } from './Formula';
import { Mascota } from './Mascota';
import { MathText } from './MathText';

interface TeacherModeModalProps {
  open: boolean;
  onClose: () => void;
  studentName: string | null;
  teacherUnlockAll: boolean;
  onToggleTeacherUnlockAll: (enabled: boolean) => void;
  onResetStudentProgress: (keepName: boolean) => void;
}

const TEACHER_PIN = '1234';

const LEVEL_PILL_ACTIVE: Record<Unit['accentColor'], string> = {
  green: 'bg-emerald-500 border-emerald-600 text-white shadow-2xs',
  blue: 'bg-sky-500 border-sky-600 text-white shadow-2xs',
  purple: 'bg-violet-500 border-violet-600 text-white shadow-2xs',
};

export const TeacherModeModal: React.FC<TeacherModeModalProps> = ({
  open,
  onClose,
  studentName,
  teacherUnlockAll,
  onToggleTeacherUnlockAll,
  onResetStudentProgress,
}) => {
  useBodyScrollLock(open);
  const [pin, setPin] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [pinError, setPinError] = useState(false);
  const [activeTab, setActiveTab] = useState<'bank' | 'controls'>('bank');
  const [selectedLevelId, setSelectedLevelId] = useState<number | 'all'>('all');
  const [query, setQuery] = useState('');
  const [confirmingReset, setConfirmingReset] = useState(false);
  const [resetDoneNotice, setResetDoneNotice] = useState(false);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const pinInputRef = useRef<HTMLInputElement | null>(null);
  const bankScrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (open) {
      setPin('');
      setPinError(false);
      setConfirmingReset(false);
      setResetDoneNotice(false);
      setActiveTab('bank');
      if (!unlocked) {
        setTimeout(() => pinInputRef.current?.focus(), 120);
      }
    }
  }, [open, unlocked]);

  const handleClose = () => {
    setUnlocked(false);
    setPin('');
    setPinError(false);
    setConfirmingReset(false);
    setExpandedIds({});
    onClose();
  };

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin.trim() === TEACHER_PIN) {
      setUnlocked(true);
      setPinError(false);
    } else {
      setPinError(true);
      setPin('');
      pinInputRef.current?.focus();
    }
  };

  const handleConfirmReset = (keepName: boolean) => {
    onResetStudentProgress(keepName);
    setConfirmingReset(false);
    setResetDoneNotice(true);
    setTimeout(() => setResetDoneNotice(false), 3500);
  };

  const toggleExpanded = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const allItems = ALL_LEVELS.flatMap((lvl) => {
    const unit = CURRICULUM.find((u) => u.id === lvl.unitId)!;
    return lvl.exercises.map((exercise) => ({ unit, level: lvl, exercise }));
  });

  const hasSearchQuery = query.trim().length > 0;

  const queryMatchedItems = allItems.filter(({ unit, level, exercise }) => {
    if (!hasSearchQuery) return true;
    const q = query.trim().toLowerCase();
    return (
      exercise.prompt.toLowerCase().includes(q) ||
      exercise.correctAnswerDisplay.toLowerCase().includes(q) ||
      level.title.toLowerCase().includes(q) ||
      unit.title.toLowerCase().includes(q)
    );
  });

  const levelMatchCounts = ALL_LEVELS.map((lvl) => {
    const unit = CURRICULUM.find((u) => u.id === lvl.unitId)!;
    return {
      level: lvl,
      accentColor: unit.accentColor,
      count: queryMatchedItems.filter((item) => item.level.id === lvl.id).length,
    };
  });

  const visibleLevelFilters = hasSearchQuery
    ? levelMatchCounts.filter((entry) => entry.count > 0)
    : levelMatchCounts;

  const effectiveSelectedLevelId =
    selectedLevelId !== 'all' &&
    !visibleLevelFilters.some((entry) => entry.level.id === selectedLevelId)
      ? 'all'
      : selectedLevelId;

  const filteredItems = queryMatchedItems.filter(({ level }) =>
    effectiveSelectedLevelId === 'all' ? true : level.id === effectiveSelectedLevelId
  );

  useEffect(() => {
    if (activeTab === 'bank') {
      bankScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [effectiveSelectedLevelId, activeTab]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className={`fixed inset-0 z-50 flex items-center justify-center ${
            unlocked ? 'p-0 md:p-5' : 'p-4 md:p-6'
          }`}
          role="dialog"
          aria-modal="true"
          aria-labelledby="teacher-mode-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={handleClose}
            className="fixed inset-0 bg-[#171E12]/45"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
            className={`relative z-10 w-full bg-white shadow-2xl border-[#E5E7EB] overflow-hidden flex flex-col ${
              unlocked
                ? 'h-[100dvh] rounded-none border-0 md:h-[90vh] md:max-w-5xl md:rounded-[24px] md:border-2 md:border-b-4'
                : 'max-w-md rounded-[24px] border-2 border-b-4'
            }`}
          >
            {/* Compact Header */}
            <div className="px-4 py-2.5 md:px-6 md:py-3 border-b border-stone-200 flex items-center justify-between gap-3 bg-white shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <Mascota
                  pose="maestro"
                  size="sm"
                  className="!w-12 !h-12 sm:!w-14 sm:!h-14"
                />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2
                      id="teacher-mode-title"
                      className="font-display text-base md:text-lg font-extrabold text-[#171E12] truncate"
                    >
                      Modo Docente
                    </h2>
                    {unlocked && teacherUnlockAll && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 font-display text-[11px] font-extrabold text-emerald-700 shrink-0">
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 rounded-full bg-emerald-500"
                        />
                        Evaluación activa
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] md:text-xs text-[#6F7B64] truncate">
                    {unlocked
                      ? 'Consulta el solucionario verificado y administra la sesión'
                      : 'Acceso restringido con PIN de docente'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleClose}
                aria-label="Cerrar Modo Docente"
                className="w-9 h-9 rounded-xl hover:bg-[#F7F9F5] border-2 border-transparent hover:border-[#E5E7EB] text-[#6F7B64] hover:text-[#171E12] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {!unlocked ? (
              <form onSubmit={handlePinSubmit} className="p-6 sm:p-8 space-y-5">
                <div className="space-y-1.5">
                  <label
                    htmlFor="teacher-pin-input"
                    className="block font-display text-sm font-extrabold text-[#171E12]"
                  >
                    Ingresa el PIN de acceso
                  </label>
                  <p className="text-xs text-[#6F7B64]">
                    Introduce el código numérico de 4 dígitos para consultar el solucionario
                    completo.
                  </p>
                </div>

                <div className="relative">
                  <KeyRound className="w-4 h-4 text-[#6F7B64] absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    ref={pinInputRef}
                    id="teacher-pin-input"
                    type="password"
                    inputMode="numeric"
                    maxLength={4}
                    value={pin}
                    onChange={(e) => {
                      const digits = e.target.value.replace(/\D/g, '').slice(0, 4);
                      setPin(digits);
                      if (pinError) setPinError(false);
                    }}
                    placeholder="••••"
                    className={`w-full pl-11 pr-4 py-3.5 rounded-[16px] border-2 font-mono text-xl font-bold tracking-[0.4em] text-[#171E12] placeholder:tracking-normal focus:outline-none focus:ring-2 transition-all ${
                      pinError
                        ? 'border-[#FF4B4B] bg-[#FFDFE0]/40 focus:ring-[#FF4B4B]/20'
                        : 'border-[#E5E7EB] focus:border-[#1CB0F6] focus:ring-[#1CB0F6]/20'
                    }`}
                  />
                </div>

                {pinError && (
                  <p className="text-xs font-semibold text-[#BA1A1A] flex items-center gap-1.5">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    PIN incorrecto. Verifica el código de 4 dígitos e inténtalo nuevamente.
                  </p>
                )}

                <div className="flex items-center justify-end gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={handleClose}
                    className="duo-btn-surface px-5 py-2.5 text-sm text-[#3F4A36] cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={pin.length < 4}
                    className={`px-6 py-2.5 text-sm ${
                      pin.length === 4
                        ? 'duo-btn-green cursor-pointer'
                        : 'rounded-[16px] font-display font-extrabold bg-[#E5E7EB] text-[#6F7B64] border-2 border-[#D1D5DB] cursor-not-allowed'
                    }`}
                  >
                    Desbloquear
                  </button>
                </div>
              </form>
            ) : (
              <>
                {/* Unified Tactile 2-Tab Segmented Navigation */}
                <div className="px-4 py-2.5 md:px-6 bg-[#F7F9F5] border-b-2 border-[#E5E7EB] shrink-0">
                  <div
                    role="tablist"
                    aria-label="Secciones del Modo Docente"
                    className="inline-flex w-full sm:w-auto items-center gap-1.5 p-1 rounded-2xl bg-[#EEF4E8] border-2 border-[#DAE7CC]"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeTab === 'bank'}
                      onClick={() => setActiveTab('bank')}
                      className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl font-display text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                        activeTab === 'bank'
                          ? 'bg-white text-[#171E12] border-2 border-[#E5E7EB] border-b-[3px] shadow-2xs'
                          : 'text-[#3F4A36] border-2 border-transparent hover:text-[#171E12]'
                      }`}
                    >
                      <BookOpen className="w-4 h-4 text-[#2B6C00]" />
                      <span>Banco de reactivos ({allItems.length})</span>
                    </button>

                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeTab === 'controls'}
                      onClick={() => setActiveTab('controls')}
                      className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl font-display text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                        activeTab === 'controls'
                          ? 'bg-white text-[#171E12] border-2 border-[#E5E7EB] border-b-[3px] shadow-2xs'
                          : 'text-[#3F4A36] border-2 border-transparent hover:text-[#171E12]'
                      }`}
                    >
                      <SlidersHorizontal className="w-4 h-4 text-[#006599]" />
                      <span>Controles de sesión</span>
                    </button>
                  </div>
                </div>

                {/* TAB 1: QUESTION BANK (Maximum Reading Space) */}
                {activeTab === 'bank' && (
                  <div ref={bankScrollRef} className="flex-1 overflow-y-auto bg-[#F7F9F5]">
                    {/* Compact Sticky Toolbar */}
                    <div className="sticky top-0 z-20 px-4 py-3 md:px-6 bg-[#F7F9F5] border-b-2 border-[#E5E7EB] space-y-2">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5">
                        {/* Level filter pills with unit accent colors */}
                        <div className="flex items-center gap-1.5 overflow-x-auto overflow-y-hidden pb-0.5 md:pb-0">
                          <button
                            type="button"
                            onClick={() => setSelectedLevelId('all')}
                            className={`px-3.5 py-1.5 rounded-xl font-display text-xs font-extrabold border-2 border-b-[3px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                              effectiveSelectedLevelId === 'all'
                                ? 'bg-[#10B981] border-[#047857] text-white'
                                : 'bg-white text-[#3F4A36] border-[#E5E7EB] hover:bg-[#EEF4E8]'
                            }`}
                          >
                            Todos ({queryMatchedItems.length})
                          </button>

                          {visibleLevelFilters.map(({ level, accentColor, count }) => (
                            <button
                              key={level.id}
                              type="button"
                              onClick={() => setSelectedLevelId(level.id)}
                              className={`px-3.5 py-1.5 rounded-xl font-display text-xs font-extrabold border-2 border-b-[3px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                                effectiveSelectedLevelId === level.id
                                  ? LEVEL_PILL_ACTIVE[accentColor]
                                  : 'bg-white text-[#3F4A36] border-[#E5E7EB] hover:bg-[#EEF4E8]'
                              }`}
                            >
                              {hasSearchQuery
                                ? `Nivel ${level.id} (${count})`
                                : `Nivel ${level.id}`}
                            </button>
                          ))}
                        </div>

                        {/* Search input (right on desktop, stacked below on mobile) */}
                        <div className="relative w-full md:w-64 shrink-0">
                          <Search className="w-4 h-4 text-[#6F7B64] absolute left-3 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Buscar pregunta o tema..."
                            className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-white border-2 border-[#E5E7EB] font-sans text-xs sm:text-sm text-[#171E12] placeholder:text-[#6F7B64] focus:outline-none focus:border-[#1CB0F6]"
                          />
                        </div>
                      </div>

                      <div className="font-sans text-[11px] sm:text-xs text-[#6F7B64] font-medium">
                        Mostrando{' '}
                        <strong className="font-display font-extrabold text-[#171E12] tabular-nums">
                          {filteredItems.length}
                        </strong>{' '}
                        de {allItems.length} reactivos
                      </div>
                    </div>

                    {/* Question Cards List */}
                    <div className="p-4 pb-[calc(1.5rem+env(safe-area-inset-bottom))] md:p-6 space-y-3.5 md:space-y-5">
                      {filteredItems.length === 0 ? (
                        <div className="duo-card p-10 text-center text-sm text-[#6F7B64]">
                          No se encontraron ejercicios con ese filtro.
                        </div>
                      ) : (
                        filteredItems.map(({ unit, level, exercise }) => {
                          const isExpanded = Boolean(expandedIds[exercise.id]);
                          return (
                            <article
                              key={exercise.id}
                              className="duo-card p-4 md:p-6 space-y-3 md:space-y-4"
                            >
                              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#6F7B64] font-semibold">
                                <span>
                                  U{unit.id} · N{level.id}: {level.title} · Ej {exercise.order}/4
                                </span>
                                <span className="font-mono font-bold text-[#171E12]">
                                  {exercise.kind === 'numeric'
                                    ? `Numérica (${exercise.unit})`
                                    : 'Opción múltiple'}
                                </span>
                              </div>

                              <h3 className="font-display text-sm md:text-base font-extrabold text-[#171E12] leading-snug">
                                <MathText text={exercise.prompt} />
                              </h3>

                              {/* Mobile Compact View + Accordion */}
                              <div className="md:hidden space-y-2.5">
                                <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2.5">
                                  <div className="font-display text-[11px] font-extrabold text-emerald-800">
                                    Respuesta correcta
                                  </div>
                                  <div className="text-sm font-semibold text-emerald-950">
                                    <MathText text={exercise.correctAnswerDisplay} />
                                  </div>
                                  {exercise.kind === 'numeric' && (
                                    <div className="text-[11px] text-emerald-800 font-mono tabular-nums mt-0.5">
                                      Rango aceptado: {formatToleranceRange(exercise.exactValue)}{' '}
                                      {exercise.unit}
                                    </div>
                                  )}
                                </div>

                                <button
                                  type="button"
                                  onClick={() => toggleExpanded(exercise.id)}
                                  aria-expanded={isExpanded}
                                  className="w-full py-2.5 px-3.5 rounded-xl bg-stone-100 hover:bg-stone-200/70 text-slate-700 font-display text-xs font-extrabold flex items-center justify-between cursor-pointer"
                                >
                                  <span>
                                    {isExpanded
                                      ? 'Ocultar diagrama y solución'
                                      : 'Ver diagrama, pista y pasos'}
                                  </span>
                                  {isExpanded ? (
                                    <ChevronUp className="w-4 h-4" />
                                  ) : (
                                    <ChevronDown className="w-4 h-4" />
                                  )}
                                </button>

                                {isExpanded && (
                                  <div className="space-y-3 pt-1">
                                    <CircuitDiagram spec={exercise.diagram} />

                                    <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 space-y-1">
                                      <div className="font-display text-xs font-extrabold text-amber-900 flex items-center gap-1.5">
                                        <Lightbulb className="w-3.5 h-3.5 text-amber-600" />
                                        Pista (1.er error)
                                      </div>
                                      <p className="text-xs text-amber-950 leading-relaxed">
                                        <SafeMathLine text={exercise.hint} />
                                      </p>
                                    </div>

                                    <div className="rounded-xl bg-stone-50 border border-stone-200 p-3 space-y-1.5">
                                      <div className="font-display text-xs font-extrabold text-slate-900">
                                        Procedimiento paso a paso
                                      </div>
                                      <ol className="list-decimal list-inside space-y-1 text-xs text-slate-700">
                                        {exercise.solutionSteps.map((step, i) => (
                                          <li key={i} className="leading-snug">
                                            <SafeMathLine text={step} />
                                          </li>
                                        ))}
                                      </ol>
                                    </div>
                                  </div>
                                )}
                              </div>

                              {/* Desktop 12-Column View */}
                              <div className="hidden md:grid md:grid-cols-12 gap-5 items-start">
                                <div className="md:col-span-5">
                                  <CircuitDiagram spec={exercise.diagram} />
                                </div>

                                <div className="md:col-span-7 space-y-3 text-sm">
                                  <div className="rounded-2xl bg-[#D7FFB8]/75 border-2 border-[#58CC02]/60 p-3.5 space-y-1">
                                    <div className="font-display text-xs font-extrabold text-[#1E5000]">
                                      Respuesta correcta
                                    </div>
                                    <div className="font-semibold text-[#1E5000]">
                                      <MathText text={exercise.correctAnswerDisplay} />
                                    </div>
                                    {exercise.kind === 'numeric' && (
                                      <div className="text-xs text-[#1E5000]/90 font-mono tabular-nums">
                                        Rango aceptado:{' '}
                                        {formatToleranceRange(exercise.exactValue)} {exercise.unit}
                                      </div>
                                    )}
                                  </div>

                                  <div className="rounded-2xl bg-[#FFF5D6]/85 border-2 border-[#FF9600]/50 p-3.5 space-y-1">
                                    <div className="font-display text-xs font-extrabold text-[#663800] flex items-center gap-1.5">
                                      <Lightbulb className="w-3.5 h-3.5 text-[#FF9600]" />
                                      Pista (1.er error)
                                    </div>
                                    <p className="text-sm text-[#663800] leading-relaxed">
                                      <SafeMathLine text={exercise.hint} />
                                    </p>
                                  </div>

                                  <div className="rounded-2xl bg-[#F7F9F5] border-2 border-[#E5E7EB] p-3.5 space-y-1.5">
                                    <div className="font-display text-xs font-extrabold text-[#171E12]">
                                      Procedimiento paso a paso (2.º error)
                                    </div>
                                    <ol className="list-decimal list-inside space-y-1 text-sm text-[#3F4A36]">
                                      {exercise.solutionSteps.map((step, i) => (
                                        <li key={i} className="leading-snug">
                                          <SafeMathLine text={step} />
                                        </li>
                                      ))}
                                    </ol>
                                  </div>
                                </div>
                              </div>
                            </article>
                          );
                        })
                      )}
                    </div>
                  </div>
                )}

                {/* TAB 2: SESSION CONTROLS */}
                {activeTab === 'controls' && (
                  <div className="flex-1 overflow-y-auto bg-[#F7F9F5] p-4 pb-[calc(1.5rem+env(safe-area-inset-bottom))] md:p-6">
                    <div className="max-w-2xl mx-auto space-y-5">
                      {/* Card 1: Evaluation Mode with Interactive Toggle Switch */}
                      <section className="duo-card p-5 sm:p-6 space-y-4">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-start gap-3.5 min-w-0">
                            <span
                              className={`w-11 h-11 rounded-2xl border-2 flex items-center justify-center shrink-0 transition-colors ${
                                teacherUnlockAll
                                  ? 'bg-[#D7FFB8]/80 border-[#58CC02]/60 text-[#2B6C00]'
                                  : 'bg-[#F7F9F5] border-[#E5E7EB] text-[#6F7B64]'
                              }`}
                            >
                              <Unlock className="w-5 h-5" />
                            </span>

                            <div className="space-y-1 min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <h3 className="font-display text-base font-extrabold text-[#171E12]">
                                  Modo Evaluación
                                </h3>
                                <span
                                  className={`px-2.5 py-0.5 rounded-full font-display text-[11px] font-extrabold ${
                                    teacherUnlockAll
                                      ? 'bg-[#D7FFB8] text-[#1E5000]'
                                      : 'bg-[#EEF4E8] text-[#3F4A36]'
                                  }`}
                                >
                                  {teacherUnlockAll ? 'Activo' : 'Inactivo'}
                                </span>
                              </div>
                              <p className="font-sans text-sm text-[#3F4A36] leading-relaxed">
                                {teacherUnlockAll
                                  ? 'Activo: los 6 niveles están desbloqueados para que puedas abrir cualquier unidad directamente desde el mapa.'
                                  : 'Inactivo: los estudiantes avanzan secuencialmente o mediante examen de salto de unidad.'}
                              </p>
                            </div>
                          </div>

                          {/* Real Interactive Toggle Switch */}
                          <button
                            type="button"
                            role="switch"
                            aria-checked={teacherUnlockAll}
                            aria-label="Activar o desactivar Modo Evaluación"
                            onClick={() => onToggleTeacherUnlockAll(!teacherUnlockAll)}
                            className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full p-1 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 cursor-pointer ${
                              teacherUnlockAll ? 'bg-[#10B981]' : 'bg-[#D1D5DB]'
                            }`}
                          >
                            <span
                              aria-hidden="true"
                              className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-xs transition-transform duration-200 ${
                                teacherUnlockAll ? 'translate-x-5' : 'translate-x-0'
                              }`}
                            />
                          </button>
                        </div>
                      </section>

                      {/* Card 2: Reset Zone (Tactile Card matching DidactiCables palette) */}
                      <section className="rounded-[20px] border-2 border-b-4 border-red-200 bg-white p-5 sm:p-6 space-y-4">
                        <div className="flex items-start gap-3.5">
                          <span className="w-11 h-11 rounded-2xl bg-[#FFDFE0]/70 border-2 border-[#FF4B4B]/40 text-[#BA1A1A] flex items-center justify-center shrink-0">
                            <AlertTriangle className="w-5 h-5" />
                          </span>
                          <div className="space-y-1">
                            <h3 className="font-display text-base font-extrabold text-[#171E12]">
                              Zona de reinicio
                            </h3>
                            <p className="font-sans text-sm text-[#3F4A36] leading-relaxed">
                              Elimina los niveles completados, progreso en curso, puntaje XP y
                              rachas guardadas en este navegador.
                            </p>
                          </div>
                        </div>

                        {resetDoneNotice ? (
                          <div className="rounded-2xl bg-[#D7FFB8]/80 border-2 border-[#58CC02] px-4 py-3 flex items-center gap-2 font-display text-xs sm:text-sm font-extrabold text-[#1E5000]">
                            <CheckCircle2 className="w-4 h-4 shrink-0" />
                            <span>Progreso local del estudiante reiniciado correctamente.</span>
                          </div>
                        ) : confirmingReset ? (
                          <div className="rounded-2xl bg-[#FFDFE0]/45 border-2 border-red-200 p-4 space-y-3">
                            <p className="font-display text-sm font-extrabold text-[#93000A]">
                              {studentName
                                ? `¿Deseas mantener el nombre «${studentName}» al reiniciar?`
                                : '¿Confirmas que deseas borrar todo el progreso local guardado?'}
                            </p>
                            <div className="flex flex-wrap items-center gap-2">
                              {studentName ? (
                                <>
                                  <button
                                    type="button"
                                    onClick={() => handleConfirmReset(true)}
                                    className="duo-btn-red px-4 py-2 text-xs cursor-pointer"
                                  >
                                    Sí, mantener nombre
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleConfirmReset(false)}
                                    className="px-4 py-2 rounded-[14px] bg-[#93000A] hover:bg-[#7A0008] text-white font-display text-xs font-extrabold transition-colors cursor-pointer"
                                  >
                                    No, borrar todo
                                  </button>
                                </>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => handleConfirmReset(false)}
                                  className="duo-btn-red px-4 py-2 text-xs cursor-pointer"
                                >
                                  Sí, reiniciar progreso
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() => setConfirmingReset(false)}
                                className="duo-btn-surface px-4 py-2 text-xs text-[#3F4A36] cursor-pointer"
                              >
                                Cancelar
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div>
                            <button
                              type="button"
                              onClick={() => setConfirmingReset(true)}
                              className="duo-btn-surface inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm !border-red-200 !text-[#BA1A1A] hover:!bg-[#FFDFE0]/40 cursor-pointer"
                            >
                              <RotateCcw className="w-4 h-4" />
                              <span>Reiniciar progreso local</span>
                            </button>
                          </div>
                        )}
                      </section>
                    </div>
                  </div>
                )}
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
