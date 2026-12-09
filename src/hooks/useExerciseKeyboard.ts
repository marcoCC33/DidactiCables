import { useEffect, useRef } from 'react';
import { Exercise } from '../types/circuit';

interface UseExerciseKeyboardOptions {
  enabled?: boolean;
  exerciseKind?: Exercise['kind'];
  isIdle: boolean;
  isHint?: boolean;
  canSubmit: boolean;
  onSelectOption: (optionId: 'A' | 'B' | 'C' | 'D') => void;
  onSubmit: () => void;
  onRetry?: () => void;
  onContinue: () => void;
}

const KEY_TO_OPTION: Record<string, 'A' | 'B' | 'C' | 'D'> = {
  A: 'A',
  B: 'B',
  C: 'C',
  D: 'D',
  '1': 'A',
  '2': 'B',
  '3': 'C',
  '4': 'D',
};

export function useExerciseKeyboard({
  enabled = true,
  exerciseKind,
  isIdle,
  isHint = false,
  canSubmit,
  onSelectOption,
  onSubmit,
  onRetry,
  onContinue,
}: UseExerciseKeyboardOptions): void {
  const stateRef = useRef({
    exerciseKind,
    isIdle,
    isHint,
    canSubmit,
    onSelectOption,
    onSubmit,
    onRetry,
    onContinue,
  });

  useEffect(() => {
    stateRef.current = {
      exerciseKind,
      isIdle,
      isHint,
      canSubmit,
      onSelectOption,
      onSubmit,
      onRetry,
      onContinue,
    };
  });

  useEffect(() => {
    if (!enabled) return;

    const onKeyDown = (e: KeyboardEvent) => {
      const current = stateRef.current;
      if (!current.exerciseKind) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const target = e.target as HTMLElement | null;
      const isTyping =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable;

      if (document.querySelector('[role="dialog"]')) return;

      if (current.exerciseKind === 'multiple-choice' && current.isIdle && !isTyping) {
        const mapped = KEY_TO_OPTION[e.key.toUpperCase()];
        if (mapped) {
          e.preventDefault();
          current.onSelectOption(mapped);
          return;
        }
      }

      if (e.key === 'Enter' && !isTyping) {
        if (current.isIdle && current.canSubmit) {
          e.preventDefault();
          current.onSubmit();
        } else if (current.isHint && current.onRetry) {
          e.preventDefault();
          current.onRetry();
        } else if (!current.isIdle) {
          e.preventDefault();
          current.onContinue();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [enabled]);
}
