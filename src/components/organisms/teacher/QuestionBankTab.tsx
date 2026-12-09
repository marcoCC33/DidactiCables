import React from 'react';
import { ChevronDown, ChevronUp, Lightbulb, Search } from 'lucide-react';
import { formatToleranceRange } from '../../../domain/math/answerValidator';
import { Exercise, Level, Unit } from '../../../types/circuit';
import { CircuitDiagram } from '../../CircuitDiagram';
import { SafeMathLine } from '../../Formula';
import { MathText } from '../../MathText';

export interface BankItem {
  unit: Unit;
  level: Level;
  exercise: Exercise;
}

export interface LevelFilterItem {
  level: Level;
  accentColor: Unit['accentColor'];
  count: number;
}

interface QuestionBankTabProps {
  bankScrollRef: React.RefObject<HTMLDivElement | null>;
  totalCount: number;
  queryMatchedCount: number;
  visibleLevelFilters: LevelFilterItem[];
  effectiveSelectedLevelId: number | 'all';
  hasSearchQuery: boolean;
  query: string;
  filteredItems: BankItem[];
  expandedIds: Record<string, boolean>;
  onSelectLevelId: (levelId: number | 'all') => void;
  onQueryChange: (q: string) => void;
  onToggleExpanded: (exerciseId: string) => void;
}

const LEVEL_PILL_ACTIVE: Record<Unit['accentColor'], string> = {
  green: 'bg-emerald-500 border-emerald-600 text-white shadow-2xs',
  blue: 'bg-sky-500 border-sky-600 text-white shadow-2xs',
  purple: 'bg-violet-500 border-violet-600 text-white shadow-2xs',
};

export const QuestionBankTab: React.FC<QuestionBankTabProps> = ({
  bankScrollRef,
  totalCount,
  queryMatchedCount,
  visibleLevelFilters,
  effectiveSelectedLevelId,
  hasSearchQuery,
  query,
  filteredItems,
  expandedIds,
  onSelectLevelId,
  onQueryChange,
  onToggleExpanded,
}) => {
  return (
    <div ref={bankScrollRef} className="flex-1 overflow-y-auto bg-[#F7F9F5]">
      <div className="sticky top-0 z-20 px-4 py-3 md:px-6 bg-[#F7F9F5] border-b-2 border-[#E5E7EB] space-y-2">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5">
          <div className="flex items-center gap-1.5 overflow-x-auto overflow-y-hidden pb-0.5 md:pb-0">
            <button
              type="button"
              onClick={() => onSelectLevelId('all')}
              className={`px-3.5 py-1.5 rounded-xl font-display text-xs font-extrabold border-2 border-b-[3px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                effectiveSelectedLevelId === 'all'
                  ? 'bg-[#10B981] border-[#047857] text-white'
                  : 'bg-white text-[#3F4A36] border-[#E5E7EB] hover:bg-[#EEF4E8]'
              }`}
            >
              Todos ({queryMatchedCount})
            </button>

            {visibleLevelFilters.map(({ level, accentColor, count }) => (
              <button
                key={level.id}
                type="button"
                onClick={() => onSelectLevelId(level.id)}
                className={`px-3.5 py-1.5 rounded-xl font-display text-xs font-extrabold border-2 border-b-[3px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  effectiveSelectedLevelId === level.id
                    ? LEVEL_PILL_ACTIVE[accentColor]
                    : 'bg-white text-[#3F4A36] border-[#E5E7EB] hover:bg-[#EEF4E8]'
                }`}
              >
                {hasSearchQuery ? `Nivel ${level.id} (${count})` : `Nivel ${level.id}`}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-64 shrink-0">
            <Search className="w-4 h-4 text-[#6F7B64] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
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
          de {totalCount} reactivos
        </div>
      </div>

      <div className="p-4 pb-[calc(1.5rem+env(safe-area-inset-bottom))] md:p-6 space-y-3.5 md:space-y-5">
        {filteredItems.length === 0 ? (
          <div className="duo-card p-10 text-center text-sm text-[#6F7B64]">
            No se encontraron ejercicios con ese filtro.
          </div>
        ) : (
          filteredItems.map(({ unit, level, exercise }) => {
            const isExpanded = Boolean(expandedIds[exercise.id]);
            return (
              <article key={exercise.id} className="duo-card p-4 md:p-6 space-y-3 md:space-y-4">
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
                    onClick={() => onToggleExpanded(exercise.id)}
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
                          Rango aceptado: {formatToleranceRange(exercise.exactValue)}{' '}
                          {exercise.unit}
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
  );
};
