import React from 'react';
import { LevelTheory } from '../../types/circuit';
import { CircuitDiagram } from '../CircuitDiagram';
import { MathText } from '../MathText';

export interface ConceptCardProps {
  concept: LevelTheory['concepts'][number];
  compact?: boolean;
  className?: string;
}

export const ConceptCard: React.FC<ConceptCardProps> = ({
  concept,
  compact = false,
  className = '',
}) => {
  return (
    <div
      className={`rounded-2xl bg-[#F7F9F5] border-2 border-[#E5E7EB] ${
        compact ? 'p-4 space-y-2' : 'p-5 space-y-2.5'
      } ${className}`.trim()}
    >
      <h2
        className={`font-display font-extrabold text-[#171E12] ${
          compact ? 'text-sm' : 'text-base'
        }`}
      >
        <MathText text={concept.title} />
      </h2>

      {concept.description && (
        <p
          className={`text-[#3F4A36] leading-relaxed ${
            compact ? 'text-xs sm:text-sm' : 'text-sm'
          }`}
        >
          <MathText text={concept.description} />
        </p>
      )}

      {concept.bullets && concept.bullets.length > 0 && (
        <ul
          className={`text-[#3F4A36] leading-relaxed ${
            compact ? 'space-y-1 text-xs sm:text-sm' : 'space-y-1.5 text-sm'
          }`}
        >
          {concept.bullets.map((bullet) => (
            <li key={bullet.label} className="flex items-start gap-2">
              <span
                aria-hidden="true"
                className={`${
                  compact ? 'mt-1.5' : 'mt-2'
                } w-1.5 h-1.5 rounded-full bg-[#58CC02] shrink-0`}
              />
              <span>
                <strong className="font-semibold text-[#171E12]">
                  <MathText text={bullet.label} />
                  {bullet.label.endsWith('?') ? '' : ':'}
                </strong>{' '}
                <MathText text={bullet.text} />
              </span>
            </li>
          ))}
        </ul>
      )}

      {concept.table && (
        <div className="overflow-x-auto rounded-xl border border-[#E5E7EB] bg-white">
          <table
            className={`w-full text-left border-collapse ${
              compact ? 'text-xs' : 'text-xs sm:text-sm'
            }`}
          >
            <thead>
              <tr className="bg-[#EEF4E8]/80 border-b border-[#E5E7EB]">
                {concept.table.headers.map((header) => (
                  <th
                    key={header}
                    className={`${
                      compact ? 'px-2.5 py-1.5' : 'px-3.5 py-2'
                    } font-display font-extrabold text-[#171E12] whitespace-nowrap`}
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB]">
              {concept.table.rows.map((row, rIdx) => (
                <tr key={rIdx} className="text-[#3F4A36]">
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className={`${
                        compact ? 'px-2.5 py-2' : 'px-3.5 py-2.5'
                      } whitespace-nowrap ${cIdx === 0 ? 'font-semibold text-[#171E12]' : ''}`}
                    >
                      <MathText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {concept.diagram && (
        <div className="pt-1">
          <CircuitDiagram spec={concept.diagram} />
        </div>
      )}
    </div>
  );
};
