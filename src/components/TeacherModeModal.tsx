import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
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
  const [selectedLevelId, setSelectedLevelId] = useState<number | 'all'>('all');
  const [query, setQuery] = useState('');
  const [confirmingReset, setConfirmingReset] = useState(false);
  const [resetDoneNotice, setResetDoneNotice] = useState(false);

  // Mobile-only navigation & collapsible accordion state (< md)
  const [mobileTab, setMobileTab] = useState<'bank' | 'controls'>('bank');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const pinInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setPin('');
      setPinError(false);
      setConfirmingReset(false);
      setResetDoneNotice(false);
      setMobileTab('bank');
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

  // First filter by search query across all 24 items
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

  // Count matches per level so level filters only show levels with results when searching
  const levelMatchCounts = ALL_LEVELS.map((lvl) => ({
    level: lvl,
    count: queryMatchedItems.filter((item) => item.level.id === lvl.id).length,
  }));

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

  return (
    <AnimatePresence>
      {open && (
        <div
          className={`fixed inset-0 z-50 flex items-center justify-center ${
            unlocked ? 'p-0 md:p-6' : 'p-4 md:p-6'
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
            className="fixed inset-0 bg-[#171E12]/50 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
            className={`relative z-10 w-full bg-white shadow-2xl border-[#E5E7EB] overflow-hidden flex flex-col ${
              unlocked
                ? 'h-[100dvh] rounded-none border-0 md:h-auto md:max-w-5xl md:max-h-[90vh] md:rounded-[24px] md:border-2 md:border-b-4'
                : 'max-w-md rounded-[24px] border-2 border-b-4'
            }`}
          >
            {/* Header */}
            <div className="px-4 py-3.5 md:px-6 md:py-5 border-b-2 border-[#E5E7EB] flex items-center justify-between gap-3 md:gap-4 bg-white shrink-0">
              <div className="flex items-center gap-2.5 md:gap-3 min-w-0">
                <Mascota pose="teoria" size="sm" className="w-10 md:w-14" />
                <div className="min-w-0">
                  <h2
                    id="teacher-mode-title"
                    className="font-display text-base md:text-lg font-extrabold text-[#171E12] truncate"
                  >
                    Modo Docente
                  </h2>
                  <p className="text-[11px] md:text-xs text-[#6F7B64] truncate">
                    {unlocked
                      ? 'Banco de 24 reactivos y controles'
                      : 'Acceso restringido con PIN de docente'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleClose}
                aria-label="Cerrar Modo Docente"
                className="w-10 h-10 rounded-2xl hover:bg-[#F7F9F5] border-2 border-transparent hover:border-[#E5E7EB] text-[#6F7B64] hover:text-[#171E12] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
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
                {/* MOBILE-ONLY: 2-tab switcher so Controls never crowd the Question Bank */}
                <div className="md:hidden px-4 py-2.5 bg-stone-50 border-b border-stone-200 shrink-0">
                  <div className="grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-stone-200/70">
                    <button
                      type="button"
                      onClick={() => setMobileTab('bank')}
                      className={`flex items-center justify-center gap-1.5 py-2 rounded-xl font-display text-xs font-extrabold transition-colors cursor-pointer ${
                        mobileTab === 'bank'
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600'
                      }`}
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Solucionario</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setMobileTab('controls')}
                      className={`flex items-center justify-center gap-1.5 py-2 rounded-xl font-display text-xs font-extrabold transition-colors cursor-pointer ${
                        mobileTab === 'controls'
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600'
                      }`}
                    >
                      <SlidersHorizontal className="w-3.5 h-3.5" />
                      <span>Controles</span>
                      {teacherUnlockAll && (
                        <span className="w-2 h-2 rounded-full bg-sky-500" aria-hidden="true" />
                      )}
                    </button>
                  </div>

                  {/* Compact single-row filter + search when viewing Solucionario on mobile */}
                  {mobileTab === 'bank' && (
                    <div className="mt-2.5 flex items-center gap-2">
                      <select
                        aria-label="Filtrar por nivel"
                        value={effectiveSelectedLevelId}
                        onChange={(e) => {
                          const val = e.target.value;
                          setSelectedLevelId(val === 'all' ? 'all' : Number(val));
                        }}
                        className="h-10 px-3 rounded-xl bg-white border border-stone-300 font-display text-xs font-extrabold text-slate-800 focus:outline-none focus:border-sky-500 shrink-0"
                      >
                        <option value="all">Todos ({queryMatchedItems.length})</option>
                        {visibleLevelFilters.map(({ level, count }) => (
                          <option key={level.id} value={level.id}>
                            {hasSearchQuery
                              ? `Nivel ${level.id} (${count})`
                              : `Nivel ${level.id}`}
                          </option>
                        ))}
                      </select>

                      <div className="relative flex-1 min-w-0">
                        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={query}
                          onChange={(e) => setQuery(e.target.value)}
                          placeholder="Buscar pregunta..."
                          className="w-full h-10 pl-9 pr-3 rounded-xl bg-white border border-stone-300 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-sky-500"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* DESKTOP-ONLY: Full Toolbar (exactamente igual que antes en md+) */}
                <div className="hidden md:block px-6 py-4 border-b-2 border-[#E5E7EB] bg-[#F7F9F5] space-y-3 shrink-0">
                  <div className="rounded-2xl bg-white border-2 border-[#E5E7EB] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className={`w-9 h-9 rounded-xl border-2 flex items-center justify-center shrink-0 ${
                          teacherUnlockAll
                            ? 'bg-[#D2ECFF] border-[#1CB0F6] text-[#006599]'
                            : 'bg-[#F7F9F5] border-[#E5E7EB] text-[#6F7B64]'
                        }`}
                      >
                        <Unlock className="w-4 h-4" />
                      </span>
                      <div>
                        <div className="font-display text-sm font-extrabold text-[#171E12]">
                          Modo Evaluación (Desbloquear los 6 niveles)
                        </div>
                        <div className="text-xs text-[#6F7B64]">
                          {teacherUnlockAll
                            ? 'Activo: puedes abrir cualquier unidad y nivel directamente desde el mapa.'
                            : 'Inactivo: los estudiantes avanzan secuencialmente o con examen de salto.'}
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      role="switch"
                      aria-checked={teacherUnlockAll}
                      onClick={() => onToggleTeacherUnlockAll(!teacherUnlockAll)}
                      className={`px-4 py-2 text-xs cursor-pointer shrink-0 ${
                        teacherUnlockAll ? 'duo-btn-blue' : 'duo-btn-surface text-[#3F4A36]'
                      }`}
                    >
                      <span>{teacherUnlockAll ? 'Activado' : 'Desactivado'}</span>
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-1.5 overflow-x-auto">
                      <button
                        type="button"
                        onClick={() => setSelectedLevelId('all')}
                        className={`px-3.5 py-1.5 rounded-xl font-display text-xs font-extrabold border-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          effectiveSelectedLevelId === 'all'
                            ? 'bg-[#58CC02] border-[#46A302] text-white'
                            : 'bg-white text-[#3F4A36] border-[#E5E7EB] hover:bg-[#EEF4E8]'
                        }`}
                      >
                        Todos ({queryMatchedItems.length})
                      </button>
                      {visibleLevelFilters.map(({ level, count }) => (
                        <button
                          key={level.id}
                          type="button"
                          onClick={() => setSelectedLevelId(level.id)}
                          className={`px-3.5 py-1.5 rounded-xl font-display text-xs font-extrabold border-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            effectiveSelectedLevelId === level.id
                              ? 'bg-[#58CC02] border-[#46A302] text-white'
                              : 'bg-white text-[#3F4A36] border-[#E5E7EB] hover:bg-[#EEF4E8]'
                          }`}
                        >
                          {hasSearchQuery
                            ? `Nivel ${level.id} (${count})`
                            : `Nivel ${level.id}`}
                        </button>
                      ))}
                    </div>

                    <div className="relative w-64 shrink-0">
                      <Search className="w-4 h-4 text-[#6F7B64] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Buscar pregunta o tema..."
                        className="w-full pl-9 pr-3 py-2 rounded-2xl bg-white border-2 border-[#E5E7EB] text-sm text-[#171E12] placeholder:text-[#6F7B64] focus:outline-none focus:border-[#1CB0F6]"
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
                    <span className="text-[#6F7B64] font-semibold">
                      Mostrando{' '}
                      <strong className="font-mono text-[#171E12] tabular-nums">
                        {filteredItems.length}
                      </strong>{' '}
                      de 24 reactivos verificados
                    </span>

                    <div className="flex items-center gap-2 flex-wrap justify-end">
                      {resetDoneNotice ? (
                        <span className="inline-flex items-center gap-1.5 text-emerald-700 font-bold">
                          <CheckCircle2 className="w-4 h-4" />
                          Progreso del estudiante reiniciado
                        </span>
                      ) : confirmingReset ? (
                        <div className="rounded-2xl bg-red-50 border-2 border-red-200 px-3.5 py-2.5 flex flex-wrap items-center gap-2">
                          <span className="text-red-800 font-bold">
                            {studentName
                              ? `¿Mantener el nombre «${studentName}»?`
                              : '¿Borrar todo el progreso guardado?'}
                          </span>
                          {studentName ? (
                            <>
                              <button
                                type="button"
                                onClick={() => handleConfirmReset(true)}
                                className="px-3 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-display font-extrabold cursor-pointer"
                              >
                                Sí, mantener nombre
                              </button>
                              <button
                                type="button"
                                onClick={() => handleConfirmReset(false)}
                                className="px-3 py-1.5 rounded-xl bg-red-800 hover:bg-red-900 text-white font-display font-extrabold cursor-pointer"
                              >
                                No, borrar nombre
                              </button>
                            </>
                          ) : (
                            <button
                              type="button"
                              onClick={() => handleConfirmReset(false)}
                              className="px-3 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-display font-extrabold cursor-pointer"
                            >
                              Sí, reiniciar
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => setConfirmingReset(false)}
                            className="px-3 py-1.5 rounded-xl bg-white hover:bg-stone-100 border border-stone-200 text-slate-700 font-display font-extrabold cursor-pointer"
                          >
                            Cancelar
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmingReset(true)}
                          className="duo-btn-red inline-flex items-center gap-1.5 px-4 py-2 text-xs cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>Reiniciar progreso local</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* MOBILE-ONLY CONTROLS TAB */}
                {mobileTab === 'controls' && (
                  <div className="md:hidden flex-1 overflow-y-auto p-4 pb-[calc(1.5rem+env(safe-area-inset-bottom))] space-y-4 bg-stone-50">
                    {/* Evaluation Mode Card */}
                    <section className="rounded-2xl bg-white border border-stone-200 p-4 space-y-3">
                      <div className="flex items-start gap-3">
                        <span
                          className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${
                            teacherUnlockAll
                              ? 'bg-sky-50 border-sky-200 text-sky-700'
                              : 'bg-stone-100 border-stone-200 text-slate-500'
                          }`}
                        >
                          <Unlock className="w-5 h-5" />
                        </span>
                        <div className="space-y-1">
                          <h3 className="font-display text-sm font-extrabold text-slate-900">
                            Modo Evaluación (Desbloquear los 6 niveles)
                          </h3>
                          <p className="text-xs text-slate-600 leading-relaxed">
                            {teacherUnlockAll
                              ? 'Activo: puedes abrir cualquier unidad y nivel directamente desde el mapa.'
                              : 'Inactivo: los estudiantes avanzan secuencialmente o mediante examen de salto.'}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        role="switch"
                        aria-checked={teacherUnlockAll}
                        onClick={() => onToggleTeacherUnlockAll(!teacherUnlockAll)}
                        className={`w-full py-3 text-sm cursor-pointer ${
                          teacherUnlockAll
                            ? 'duo-btn-blue'
                            : 'duo-btn-surface text-slate-700'
                        }`}
                      >
                        {teacherUnlockAll
                          ? 'Activado (toca para desactivar)'
                          : 'Activar Modo Evaluación'}
                      </button>
                    </section>

                    {/* Reset Local Progress Card */}
                    <section className="rounded-2xl bg-white border border-red-200 p-4 space-y-3">
                      <div className="space-y-1">
                        <h3 className="font-display text-sm font-extrabold text-red-800">
                          Reiniciar progreso local
                        </h3>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          Borra niveles completados, puntaje XP y rachas guardadas en este
                          navegador.
                        </p>
                      </div>

                      {resetDoneNotice ? (
                        <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-3 flex items-center gap-2 text-xs font-bold text-emerald-800">
                          <CheckCircle2 className="w-4 h-4 shrink-0" />
                          <span>Progreso del estudiante reiniciado correctamente.</span>
                        </div>
                      ) : confirmingReset ? (
                        <div className="rounded-xl bg-red-50 border border-red-200 p-3.5 space-y-2.5">
                          <p className="text-xs font-bold text-red-900">
                            {studentName
                              ? `¿Quieres mantener el nombre «${studentName}»?`
                              : '¿Confirmas que deseas borrar todo el progreso guardado?'}
                          </p>
                          <div className="flex flex-col gap-2">
                            {studentName ? (
                              <>
                                <button
                                  type="button"
                                  onClick={() => handleConfirmReset(true)}
                                  className="w-full py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-display text-xs font-extrabold cursor-pointer"
                                >
                                  Sí, mantener nombre y reiniciar
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleConfirmReset(false)}
                                  className="w-full py-2.5 rounded-xl bg-red-800 hover:bg-red-900 text-white font-display text-xs font-extrabold cursor-pointer"
                                >
                                  No, borrar también el nombre
                                </button>
                              </>
                            ) : (
                              <button
                                type="button"
                                onClick={() => handleConfirmReset(false)}
                                className="w-full py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-display text-xs font-extrabold cursor-pointer"
                              >
                                Sí, reiniciar todo
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => setConfirmingReset(false)}
                              className="w-full py-2.5 rounded-xl bg-white border border-stone-200 text-slate-700 font-display text-xs font-extrabold cursor-pointer"
                            >
                              Cancelar
                            </button>
                          </div>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmingReset(true)}
                          className="duo-btn-red w-full inline-flex items-center justify-center gap-2 py-3 text-sm cursor-pointer"
                        >
                          <RotateCcw className="w-4 h-4" />
                          <span>Reiniciar progreso local</span>
                        </button>
                      )}
                    </section>
                  </div>
                )}

                {/* QUESTION BANK LIST (always shown on md+, shown on mobile when mobileTab === 'bank') */}
                <div
                  className={`${
                    mobileTab === 'bank' ? 'block' : 'hidden md:block'
                  } flex-1 overflow-y-auto p-4 pb-[calc(1.5rem+env(safe-area-inset-bottom))] md:p-6 space-y-3.5 md:space-y-5 bg-[#F7F9F5]`}
                >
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

                          {/* MOBILE COMPACT ANSWER + ACCORDION TOGGLE */}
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

                          {/* DESKTOP FULL VIEW (unchanged on md+) */}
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
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
