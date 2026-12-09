import React from 'react';
import { Zap } from 'lucide-react';
import { FormulaItem, Unit } from '../../types/circuit';
import { Formula, FormulaList, LabeledFormulaList } from '../Formula';
import { MathText } from '../MathText';

export type FormulaCardVariant = 'default' | 'highlighted' | 'compact' | 'unit';

export interface FormulaCardProps {
  formula: FormulaItem;
  variant?: FormulaCardVariant;
  accentColor?: Unit['accentColor'];
  className?: string;
}

const UNIT_BORDER: Record<Unit['accentColor'], string> = {
  green: 'border-emerald-200 bg-emerald-50/40',
  blue: 'border-sky-200 bg-sky-50/40',
  purple: 'border-violet-200 bg-violet-50/40',
};

function getContainerClass(
  variant: FormulaCardVariant,
  accentColor?: Unit['accentColor']
): string {
  switch (variant) {
    case 'highlighted':
      return 'w-full rounded-2xl bg-white border-2 border-[#1CB0F6]/40 p-5 space-y-3 min-w-0';
    case 'compact':
      return 'rounded-2xl bg-[#D2ECFF]/45 border-2 border-[#1CB0F6]/50 p-4 min-w-0';
    case 'unit':
      return `w-full rounded-2xl border p-4 sm:p-5 bg-white min-w-0 ${
        accentColor ? UNIT_BORDER[accentColor] : 'border-stone-200'
      }`;
    case 'default':
    default:
      return 'rounded-2xl p-4 border-2 bg-[#F7F9F5] border-[#E5E7EB] min-w-0';
  }
}

export const FormulaCard: React.FC<FormulaCardProps> = ({
  formula,
  variant = 'default',
  accentColor,
  className = '',
}) => {
  const isLarge = variant === 'highlighted' || variant === 'unit';

  return (
    <div className={`${getContainerClass(variant, accentColor)} ${className}`.trim()}>
      {formula.steps && formula.steps.length > 0 ? (
        <div className={isLarge ? 'space-y-2.5' : 'space-y-2'}>
          <div
            className={`font-display font-extrabold text-[#006599] ${
              isLarge ? 'text-base' : 'text-sm'
            }`}
          >
            {formula.label}
          </div>
          <ol
            className={`space-y-2 leading-relaxed ${
              isLarge ? 'text-sm text-slate-700' : 'text-xs text-[#171E12]'
            }`}
          >
            {formula.steps.map((step, sIdx) => (
              <li key={sIdx} className="flex items-start gap-2.5">
                <span
                  className={`rounded-full bg-[#D2ECFF]/70 border border-[#1CB0F6]/50 text-[#006599] font-mono font-bold flex items-center justify-center shrink-0 mt-0.5 ${
                    isLarge ? 'w-6 h-6 text-xs' : 'w-5 h-5 text-[11px]'
                  }`}
                >
                  {sIdx + 1}
                </span>
                <span className="min-w-0">
                  <MathText text={step} />
                </span>
              </li>
            ))}
          </ol>
        </div>
      ) : formula.labeledFormulas && formula.labeledFormulas.length > 0 ? (
        <div className={isLarge ? 'space-y-3' : 'space-y-2.5'}>
          <div
            className={`font-display font-extrabold text-[#171E12] ${
              isLarge ? 'text-base' : 'text-sm'
            }`}
          >
            <MathText text={formula.label} />
          </div>
          <LabeledFormulaList items={formula.labeledFormulas} colorClassName="text-[#006599]" />
          {formula.keyRule && (
            <div className="rounded-xl bg-sky-50/90 border border-[#1CB0F6]/40 px-3.5 py-2 flex items-center gap-2 text-xs sm:text-sm font-medium text-[#004B73]">
              <Zap className="w-4 h-4 text-[#006599] shrink-0" />
              <span>
                <MathText text={formula.keyRule} />
              </span>
            </div>
          )}
        </div>
      ) : (
        <>
          {formula.texList && formula.texList.length > 0 ? (
            <FormulaList formulas={formula.texList} colorClassName="text-[#006599]" />
          ) : (
            <Formula
              tex={formula.expression}
              size="md"
              displayMode
              className="text-[#006599]"
            />
          )}
          <div
            className={`mt-2 font-display font-extrabold text-[#171E12] ${
              isLarge ? 'text-sm' : 'text-xs'
            }`}
          >
            <MathText text={formula.label} />
          </div>
        </>
      )}
    </div>
  );
};
