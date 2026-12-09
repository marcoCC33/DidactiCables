import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, SlidersHorizontal, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ALL_LEVELS, CURRICULUM } from '../../../data/curriculum';
import { useBodyScrollLock } from '../../../hooks/useBodyScrollLock';
import { IconButton } from '../../atoms';
import { Mascota } from '../../Mascota';
import { QuestionBankTab } from './QuestionBankTab';
import { TeacherControlsTab } from './TeacherControlsTab';
import { TeacherPinGate } from './TeacherPinGate';

interface TeacherModeModalProps {
  open: boolean;
  onClose: () => void;
  studentName: string | null;
  teacherUnlockAll: boolean;
  onToggleTeacherUnlockAll: (enabled: boolean) => void;
  onResetStudentProgress: (keepName: boolean) => void;
}

const TEACHER_PIN = (import.meta.env.VITE_TEACHER_PIN as string | undefined)?.trim() || '1234';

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
  const resetNoticeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetNoticeTimerRef.current !== null) {
        window.clearTimeout(resetNoticeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!open || unlocked) return;
    const timerId = window.setTimeout(() => pinInputRef.current?.focus(), 120);
    return () => window.clearTimeout(timerId);
  }, [open, unlocked]);

  const handleClose = useCallback(() => {
    if (resetNoticeTimerRef.current !== null) {
      window.clearTimeout(resetNoticeTimerRef.current);
      resetNoticeTimerRef.current = null;
    }
    setUnlocked(false);
    setPin('');
    setPinError(false);
    setActiveTab('bank');
    setConfirmingReset(false);
    setResetDoneNotice(false);
    setExpandedIds({});
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, handleClose]);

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
    if (resetNoticeTimerRef.current !== null) {
      window.clearTimeout(resetNoticeTimerRef.current);
    }
    resetNoticeTimerRef.current = window.setTimeout(() => {
      setResetDoneNotice(false);
      resetNoticeTimerRef.current = null;
    }, 3500);
  };

  const toggleExpanded = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const allItems = useMemo(
    () =>
      ALL_LEVELS.flatMap((lvl) => {
        const unit = CURRICULUM.find((u) => u.id === lvl.unitId)!;
        return lvl.exercises.map((exercise) => ({ unit, level: lvl, exercise }));
      }),
    []
  );

  const hasSearchQuery = query.trim().length > 0;

  const queryMatchedItems = useMemo(() => {
    if (!hasSearchQuery) return allItems;
    const q = query.trim().toLowerCase();
    return allItems.filter(
      ({ unit, level, exercise }) =>
        exercise.prompt.toLowerCase().includes(q) ||
        exercise.correctAnswerDisplay.toLowerCase().includes(q) ||
        level.title.toLowerCase().includes(q) ||
        unit.title.toLowerCase().includes(q)
    );
  }, [allItems, hasSearchQuery, query]);

  const levelMatchCounts = useMemo(
    () =>
      ALL_LEVELS.map((lvl) => {
        const unit = CURRICULUM.find((u) => u.id === lvl.unitId)!;
        return {
          level: lvl,
          accentColor: unit.accentColor,
          count: queryMatchedItems.filter((item) => item.level.id === lvl.id).length,
        };
      }),
    [queryMatchedItems]
  );

  const visibleLevelFilters = useMemo(
    () =>
      hasSearchQuery
        ? levelMatchCounts.filter((entry) => entry.count > 0)
        : levelMatchCounts,
    [hasSearchQuery, levelMatchCounts]
  );

  const effectiveSelectedLevelId =
    selectedLevelId !== 'all' &&
    !visibleLevelFilters.some((entry) => entry.level.id === selectedLevelId)
      ? 'all'
      : selectedLevelId;

  const filteredItems = useMemo(
    () =>
      queryMatchedItems.filter(({ level }) =>
        effectiveSelectedLevelId === 'all' ? true : level.id === effectiveSelectedLevelId
      ),
    [queryMatchedItems, effectiveSelectedLevelId]
  );

  const handleSelectLevelId = (nextLevelId: number | 'all') => {
    setSelectedLevelId(nextLevelId);
    bankScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleChangeTab = (nextTab: 'bank' | 'controls') => {
    setActiveTab(nextTab);
    if (nextTab === 'bank') {
      bankScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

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
            <div className="px-4 py-2.5 md:px-6 md:py-3 border-b border-stone-200 flex items-center justify-between gap-3 bg-white shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <Mascota pose="maestro" size="xs" />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2
                      id="teacher-mode-title"
                      className="font-display text-base md:text-lg font-extrabold text-[#171E12] truncate"
                    >
                      Modo Docente
                    </h2>
                    {unlocked && teacherUnlockAll && (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 font-display text-[11px] font-extrabold text-emerald-700 shrink-0">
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

              <IconButton size="sm" onClick={handleClose} aria-label="Cerrar Modo Docente">
                <X className="w-5 h-5" />
              </IconButton>
            </div>

            {!unlocked ? (
              <TeacherPinGate
                pin={pin}
                pinError={pinError}
                pinInputRef={pinInputRef}
                onPinChange={(digits) => {
                  setPin(digits);
                  if (pinError) setPinError(false);
                }}
                onCancel={handleClose}
                onSubmit={handlePinSubmit}
              />
            ) : (
              <>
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
                      onClick={() => handleChangeTab('bank')}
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
                      onClick={() => handleChangeTab('controls')}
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

                {activeTab === 'bank' && (
                  <QuestionBankTab
                    bankScrollRef={bankScrollRef}
                    totalCount={allItems.length}
                    queryMatchedCount={queryMatchedItems.length}
                    visibleLevelFilters={visibleLevelFilters}
                    effectiveSelectedLevelId={effectiveSelectedLevelId}
                    hasSearchQuery={hasSearchQuery}
                    query={query}
                    filteredItems={filteredItems}
                    expandedIds={expandedIds}
                    onSelectLevelId={handleSelectLevelId}
                    onQueryChange={setQuery}
                    onToggleExpanded={toggleExpanded}
                  />
                )}

                {activeTab === 'controls' && (
                  <TeacherControlsTab
                    studentName={studentName}
                    teacherUnlockAll={teacherUnlockAll}
                    confirmingReset={confirmingReset}
                    resetDoneNotice={resetDoneNotice}
                    onToggleTeacherUnlockAll={onToggleTeacherUnlockAll}
                    onStartResetConfirm={() => setConfirmingReset(true)}
                    onCancelResetConfirm={() => setConfirmingReset(false)}
                    onConfirmReset={handleConfirmReset}
                  />
                )}
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
