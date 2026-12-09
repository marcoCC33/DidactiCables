import React from 'react';
import { AlertCircle } from 'lucide-react';
import { ELECTRICAL_UNITS } from '../../domain/math/answerValidator';
import { ElectricalUnit } from '../../types/circuit';
import { Button } from '../atoms/Button';
import { Formula } from '../Formula';

export interface NumericUnitInputProps {
  inputId: string;
  inputRef: React.RefObject<HTMLInputElement | null>;
  value: string;
  selectedUnit: ElectricalUnit | null;
  locked: boolean;
  feedbackTone: 'idle' | 'correct' | 'hint' | 'wrong';
  formatError: string | null;
  canSubmit: boolean;
  showSubmit: boolean;
  submitLabel?: string;
  onValueChange: (value: string) => void;
  onUnitChange: (unit: ElectricalUnit | null) => void;
}

const INPUT_TONE_CLASSES: Record<'idle' | 'correct' | 'hint' | 'wrong', string> = {
  idle: 'bg-white border-stone-200 focus:border-sky-500 focus:ring-sky-500/20',
  correct: 'bg-emerald-50 border-emerald-500 focus:ring-emerald-500/30',
  hint: 'bg-amber-50 border-amber-500 focus:ring-amber-500/30',
  wrong: 'bg-red-50 border-red-500 focus:ring-red-500/30',
};

export const NumericUnitInput: React.FC<NumericUnitInputProps> = ({
  inputId,
  inputRef,
  value,
  selectedUnit,
  locked,
  feedbackTone,
  formatError,
  canSubmit,
  showSubmit,
  submitLabel = 'Enviar',
  onValueChange,
  onUnitChange,
}) => {
  return (
    <div className="space-y-2.5">
      <label htmlFor={inputId} className="block font-display text-sm font-extrabold text-slate-900">
        Respuesta
      </label>

      <div className="flex flex-col md:flex-row md:items-center gap-2.5">
        <input
          ref={inputRef}
          id={inputId}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          disabled={locked}
          value={value}
          onChange={(e) => onValueChange(e.target.value)}
          placeholder="Ingresa el valor"
          className={`w-full md:flex-1 md:min-w-0 h-12 rounded-[16px] border-2 px-4 font-mono text-lg font-bold tabular-nums text-slate-900 placeholder:font-sans placeholder:text-base placeholder:font-medium placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all ${INPUT_TONE_CLASSES[feedbackTone]}`}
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
                disabled={locked}
                onClick={() => onUnitChange(active ? null : u)}
                aria-pressed={active}
                className={`h-12 md:min-w-[48px] px-3 rounded-[16px] border-2 font-mono text-base font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 flex items-center justify-center ${
                  active
                    ? 'bg-sky-500 border-sky-600 text-white'
                    : 'bg-white border-stone-200 hover:bg-stone-100 text-slate-700'
                } ${locked ? 'cursor-default opacity-80' : 'cursor-pointer'}`}
              >
                <Formula tex={u === 'Ω' ? '\\Omega' : `\\text{${u}}`} size="sm" />
              </button>
            );
          })}
        </div>

        {showSubmit && (
          <Button
            type="submit"
            disabled={!canSubmit}
            className="w-full md:w-auto shrink-0 h-12"
          >
            {submitLabel}
          </Button>
        )}
      </div>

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
  );
};
