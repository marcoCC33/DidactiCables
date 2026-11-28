import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  GraduationCap,
  KeyRound,
  Lightbulb,
  RotateCcw,
  Search,
  Unlock,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ALL_LEVELS, CURRICULUM } from '../data/curriculum';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { formatToleranceRange } from '../utils/storage';
import { CircuitDiagram } from './CircuitDiagram';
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

  const pinInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setPin('');
      setPinError(false);
      setConfirmingReset(false);
      setResetDoneNotice(false);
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

  const allItems = ALL_LEVELS.flatMap((lvl) => {
    const unit = CURRICULUM.find((u) => u.id === lvl.unitId)!;
    return lvl.exercises.map((exercise) => ({ unit, level: lvl, exercise }));
  });

  const filteredItems = allItems.filter(({ unit, level, exercise }) => {
    if (selectedLevelId !== 'all' && level.id !== selectedLevelId) return false;
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      exercise.prompt.toLowerCase().includes(q) ||
      exercise.correctAnswerDisplay.toLowerCase().includes(q) ||
      level.title.toLowerCase().includes(q) ||
      unit.title.toLowerCase().includes(q)
    );
  });

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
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
            className={`relative z-10 w-full bg-white rounded-[24px] shadow-2xl border-2 border-[#E5E7EB] border-b-4 overflow-hidden flex flex-col ${
              unlocked ? 'max-w-5xl max-h-[90vh]' : 'max-w-md'
            }`}
          >
            {/* Header */}
            <div className="px-6 py-5 border-b-2 border-[#E5E7EB] flex items-center justify-between gap-4 bg-white">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-2xl bg-[#EEF4E8] border-2 border-[#DAE7CC] text-[#2B6C00] flex items-center justify-center shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </span>
                <div>
                  <h2
                    id="teacher-mode-title"
                    className="font-display text-lg font-extrabold text-[#171E12]"
                  >
                    Modo Docente
                  </h2>
                  <p className="text-xs text-[#6F7B64]">
                    {unlocked
                      ? 'Banco completo de 24 ejercicios, respuestas y procedimientos'
                      : 'Acceso restringido con PIN de docente'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleClose}
                aria-label="Cerrar Modo Docente"
                className="w-10 h-10 rounded-2xl hover:bg-[#F7F9F5] border-2 border-transparent hover:border-[#E5E7EB] text-[#6F7B64] hover:text-[#171E12] flex items-center justify-center transition-colors cursor-pointer"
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
                {/* Toolbar: Evaluation Unlock Switch + Filter + Search + Reset */}
                <div className="px-6 py-4 border-b-2 border-[#E5E7EB] bg-[#F7F9F5] space-y-3">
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
                        <div className="font-display text-xs sm:text-sm font-extrabold text-[#171E12]">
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

                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                    <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
                      <button
                        type="button"
                        onClick={() => setSelectedLevelId('all')}
                        className={`px-3.5 py-1.5 rounded-xl font-display text-xs font-extrabold border-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          selectedLevelId === 'all'
                            ? 'bg-[#58CC02] border-[#46A302] text-white'
                            : 'bg-white text-[#3F4A36] border-[#E5E7EB] hover:bg-[#EEF4E8]'
                        }`}
                      >
                        Todos (24)
                      </button>
                      {ALL_LEVELS.map((lvl) => (
                        <button
                          key={lvl.id}
                          type="button"
                          onClick={() => setSelectedLevelId(lvl.id)}
                          className={`px-3.5 py-1.5 rounded-xl font-display text-xs font-extrabold border-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            selectedLevelId === lvl.id
                              ? 'bg-[#58CC02] border-[#46A302] text-white'
                              : 'bg-white text-[#3F4A36] border-[#E5E7EB] hover:bg-[#EEF4E8]'
                          }`}
                        >
                          Nivel {lvl.id}
                        </button>
                      ))}
                    </div>

                    <div className="relative w-full md:w-64 shrink-0">
                      <Search className="w-4 h-4 text-[#6F7B64] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Buscar pregunta o tema..."
                        className="w-full pl-9 pr-3 py-2 rounded-2xl bg-white border-2 border-[#E5E7EB] text-xs sm:text-sm text-[#171E12] placeholder:text-[#6F7B64] focus:outline-none focus:border-[#1CB0F6]"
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

                {/* Scrollable Question Bank List */}
                <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5 bg-[#F7F9F5]">
                  {filteredItems.length === 0 ? (
                    <div className="duo-card p-10 text-center text-sm text-[#6F7B64]">
                      No se encontraron ejercicios con ese filtro.
                    </div>
                  ) : (
                    filteredItems.map(({ unit, level, exercise }) => (
                      <article key={exercise.id} className="duo-card p-5 sm:p-6 space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#6F7B64] font-semibold">
                          <span>
                            Unidad {unit.id} · Nivel {level.id}: {level.title} · Ejercicio{' '}
                            {exercise.order}/4
                          </span>
                          <span className="font-mono font-bold text-[#171E12]">
                            {exercise.kind === 'numeric'
                              ? `Numérica (${exercise.unit})`
                              : 'Opción múltiple'}
                          </span>
                        </div>

                        <h3 className="font-display text-base font-extrabold text-[#171E12] leading-snug">
                          <MathText text={exercise.prompt} />
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
                          <div className="md:col-span-5">
                            <CircuitDiagram spec={exercise.diagram} />
                          </div>

                          <div className="md:col-span-7 space-y-3 text-sm">
                            <div className="rounded-2xl bg-[#D7FFB8]/75 border-2 border-[#58CC02]/60 p-3.5 space-y-1">
                              <div className="font-display text-xs font-extrabold text-[#1E5000]">
                                Respuesta correcta
                              </div>
                              <div className="font-mono font-bold text-[#1E5000]">
                                <MathText text={exercise.correctAnswerDisplay} />
                              </div>
                              {exercise.kind === 'numeric' && (
                                <div className="text-xs text-[#1E5000]/90 font-mono tabular-nums">
                                  Rango aceptado (±3%):{' '}
                                  {formatToleranceRange(exercise.exactValue)} {exercise.unit}
                                </div>
                              )}
                            </div>

                            <div className="rounded-2xl bg-[#FFF5D6]/85 border-2 border-[#FF9600]/50 p-3.5 space-y-1">
                              <div className="font-display text-xs font-extrabold text-[#663800] flex items-center gap-1.5">
                                <Lightbulb className="w-3.5 h-3.5 text-[#FF9600]" />
                                Pista (1.er error)
                              </div>
                              <p className="text-xs sm:text-sm text-[#663800] leading-relaxed">
                                <MathText text={exercise.hint} />
                              </p>
                            </div>

                            <div className="rounded-2xl bg-[#F7F9F5] border-2 border-[#E5E7EB] p-3.5 space-y-1.5">
                              <div className="font-display text-xs font-extrabold text-[#171E12]">
                                Procedimiento paso a paso (2.º error)
                              </div>
                              <ol className="list-decimal list-inside space-y-1 text-xs sm:text-sm text-[#3F4A36]">
                                {exercise.solutionSteps.map((step, i) => (
                                  <li key={i} className="leading-snug">
                                    <MathText text={step} />
                                  </li>
                                ))}
                              </ol>
                            </div>
                          </div>
                        </div>
                      </article>
                    ))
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
