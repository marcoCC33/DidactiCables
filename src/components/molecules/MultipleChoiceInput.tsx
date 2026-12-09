import React from 'react';
import { MultipleChoiceOption } from '../../types/circuit';
import { MathText } from '../MathText';

export interface MultipleChoiceInputProps {
  options: MultipleChoiceOption[];
  selectedOption: string | null;
  correctOptionId: string;
  locked: boolean;
  showCorrect: boolean;
  showWrong: boolean;
  onSelect: (optionId: 'A' | 'B' | 'C' | 'D') => void;
}

export const MultipleChoiceInput: React.FC<MultipleChoiceInputProps> = ({
  options,
  selectedOption,
  correctOptionId,
  locked,
  showCorrect,
  showWrong,
  onSelect,
}) => {
  return (
    <div
      className="grid grid-cols-1 gap-3"
      role="radiogroup"
      aria-label="Opciones de respuesta"
    >
      {options.map((opt) => {
        const isSelected = selectedOption === opt.id;
        const highlightCorrect = showCorrect && opt.id === correctOptionId;
        const highlightWrong = showWrong && isSelected && opt.id !== correctOptionId;

        return (
          <button
            key={opt.id}
            type="button"
            disabled={locked}
            onClick={() => onSelect(opt.id)}
            className={`w-full text-left rounded-[16px] border-2 border-b-4 px-4 sm:px-5 py-3.5 sm:py-4 flex items-center gap-3.5 transition-all min-h-[56px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1CB0F6] ${
              highlightCorrect
                ? 'bg-[#D7FFB8]/75 border-[#58CC02] text-[#1E5000]'
                : highlightWrong
                  ? 'bg-[#FFDFE0]/80 border-[#FF4B4B] text-[#93000A]'
                  : isSelected
                    ? 'bg-[#D2ECFF]/65 border-[#1CB0F6] text-[#004B73]'
                    : 'bg-white border-[#E5E7EB] hover:bg-[#F7F9F5] hover:border-[#DAE7CC] text-[#171E12]'
            } ${
              locked
                ? 'cursor-default'
                : 'cursor-pointer active:border-b-2 active:translate-y-[2px]'
            }`}
          >
            <span
              className={`w-8 h-8 rounded-xl border-2 font-mono text-xs font-bold flex items-center justify-center shrink-0 transition-colors ${
                highlightCorrect
                  ? 'bg-[#58CC02] border-[#46A302] text-white'
                  : highlightWrong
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
  );
};
