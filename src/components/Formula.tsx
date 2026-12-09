import React, { useMemo } from 'react';
import katex from 'katex';
import { InlinePiece, parseMathLine } from '../domain/math/latexParser';
import { LabeledFormula } from '../types/circuit';

export type FormulaSize = 'sm' | 'md' | 'lg';

export interface FormulaProps {
  tex: string;
  size?: FormulaSize;
  variant?: 'primary' | 'secondary' | 'inline';
  displayMode?: boolean;
  className?: string;
}

const SIZE_CLASSES: Record<FormulaSize, string> = {
  sm: 'text-[1em] font-normal leading-normal',
  md: 'text-lg sm:text-xl font-normal leading-snug text-left',
  lg: 'text-xl font-normal leading-snug text-left',
};

export const Formula: React.FC<FormulaProps> = ({
  tex,
  size,
  variant = 'primary',
  displayMode = false,
  className = '',
}) => {
  const resolvedSize: FormulaSize =
    size ?? (variant === 'inline' ? 'sm' : 'md');
  const isInline = resolvedSize === 'sm' && !displayMode;

  const rendered = useMemo(() => {
    try {
      const html = katex.renderToString(tex, {
        displayMode,
        throwOnError: true,
        strict: 'ignore',
        output: 'htmlAndMathml',
      });
      return { html, error: false };
    } catch {
      return { html: '', error: true };
    }
  }, [tex, displayMode]);

  if (rendered.error) {
    return (
      <span
        className="inline-block rounded-md bg-amber-50 border border-amber-200 px-2 py-0.5 text-xs font-sans font-normal text-amber-800"
        title="No se pudo renderizar esta expresión matemática"
      >
        Fórmula no válida
      </span>
    );
  }

  if (isInline) {
    return (
      <span
        className={`inline align-baseline whitespace-nowrap ${SIZE_CLASSES.sm} ${className}`}
        dangerouslySetInnerHTML={{ __html: rendered.html }}
      />
    );
  }

  return (
    <div
      className={`w-full max-w-full overflow-x-auto overflow-y-hidden text-left py-1 ${
        displayMode ? 'formula-display-left' : ''
      } ${SIZE_CLASSES[resolvedSize]} ${className}`}
    >
      <span
        className="inline-block whitespace-nowrap pr-1.5"
        dangerouslySetInnerHTML={{ __html: rendered.html }}
      />
    </div>
  );
};

export function isWideFormulaItem(texList?: string[]): boolean {
  if (!texList || texList.length === 0) return false;
  return texList.some((tex) => tex.length > 30);
}

export const FormulaList: React.FC<{
  formulas: string[];
  colorClassName?: string;
}> = ({ formulas, colorClassName = 'text-[#006599]' }) => {
  if (!formulas.length) return null;

  return (
    <div className={`flex flex-col divide-y divide-slate-200/70 text-left ${colorClassName}`}>
      {formulas.map((tex, idx) => (
        <div key={`${idx}-${tex}`} className="min-w-0 py-2 first:pt-0 last:pb-0">
          <Formula tex={tex} size="md" displayMode />
        </div>
      ))}
    </div>
  );
};

export const LabeledFormulaList: React.FC<{
  items: LabeledFormula[];
  colorClassName?: string;
}> = ({ items, colorClassName = 'text-[#006599]' }) => {
  if (!items.length) return null;

  return (
    <div className={`flex flex-col divide-y divide-slate-200/70 text-left ${colorClassName}`}>
      {items.map((item, idx) => (
        <div
          key={`${idx}-${item.tag}`}
          className="min-w-0 py-2.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 sm:gap-4"
        >
          <span className="order-1 sm:order-2 self-start sm:self-center inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#EEF4E8] border border-[#DAE7CC] font-display text-[11px] font-extrabold text-[#2B6C00] whitespace-nowrap shrink-0">
            {item.tag}
          </span>
          <div className="order-2 sm:order-1 min-w-0 flex-1">
            <Formula tex={item.tex} size="md" displayMode />
          </div>
        </div>
      ))}
    </div>
  );
};

function renderPiecesWithGluedPunctuation(
  pieces: InlinePiece[],
  formulaClassName = ''
): React.ReactNode[] {
  const normalized = pieces.map((p) => ({ ...p }));
  const nodes: React.ReactNode[] = [];

  for (let i = 0; i < normalized.length; i++) {
    const cur = normalized[i];
    if (cur.kind === 'text') {
      if (cur.value) {
        nodes.push(<React.Fragment key={`txt-${i}`}>{cur.value}</React.Fragment>);
      }
      continue;
    }

    let leading = '';
    const prev = nodes.length > 0 ? normalized[i - 1] : undefined;
    if (prev && prev.kind === 'text' && /[([]$/.test(prev.value)) {
      leading = prev.value.slice(-1);
      prev.value = prev.value.slice(0, -1);
      nodes[nodes.length - 1] = prev.value ? (
        <React.Fragment key={`txt-${i - 1}`}>{prev.value}</React.Fragment>
      ) : null;
    }

    let trailing = '';
    const next = normalized[i + 1];
    if (next && next.kind === 'text') {
      const m = next.value.match(/^[)\].,;:?!]+/);
      if (m) {
        trailing = m[0];
        next.value = next.value.slice(trailing.length);
      }
    }

    if (leading || trailing) {
      nodes.push(
        <span key={`grp-${i}`} className="whitespace-nowrap">
          {leading}
          <Formula tex={cur.value} size="sm" className={formulaClassName} />
          {trailing}
        </span>
      );
    } else {
      nodes.push(
        <Formula
          key={`eq-${i}`}
          tex={cur.value}
          size="sm"
          className={formulaClassName}
        />
      );
    }
  }

  return nodes;
}

export const SafeMathLine: React.FC<{
  text: string;
  formulaClassName?: string;
}> = ({ text, formulaClassName = '' }) => {
  const pieces = parseMathLine(text);
  return <span>{renderPiecesWithGluedPunctuation(pieces, formulaClassName)}</span>;
};
