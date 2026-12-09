import React from 'react';
import { BookText, CheckCircle2, Lightbulb } from 'lucide-react';
import { Level, Unit } from '../types/circuit';
import { Button } from './atoms';
import { CircuitDiagram } from './CircuitDiagram';
import { Formula, SafeMathLine } from './Formula';
import { MathText } from './MathText';
import { ConceptCard, Drawer, FormulaCard } from './molecules';

interface TheoryDrawerProps {
  open: boolean;
  onClose: () => void;
  unit: Unit;
  level: Level;
}

export const TheoryDrawer: React.FC<TheoryDrawerProps> = ({
  open,
  onClose,
  unit,
  level,
}) => {
  const { theory } = level;

  return (
    <Drawer
      open={open}
      onClose={onClose}
      title="Resumen de teoría"
      subtitle={`Unidad ${unit.id} · Nivel ${level.id}: ${level.title}`}
      titleId="theory-drawer-title"
      closeLabel="Cerrar resumen de teoría"
      maxWidth="lg"
      leading={
        <span className="w-10 h-10 rounded-2xl bg-[#D7FFB8] border-2 border-[#58CC02]/60 text-[#2B6C00] flex items-center justify-center shrink-0">
          <BookText className="w-5 h-5" />
        </span>
      }
      footer={
        <Button onClick={onClose} fullWidth size="md">
          Seguir con el ejercicio
        </Button>
      }
    >
      <p className="text-sm text-[#3F4A36] leading-relaxed">
        <MathText text={theory.intro} />
      </p>

      {theory.concepts.length > 0 && (
        <div className="space-y-2.5">
          <h3 className="font-display text-sm font-extrabold text-[#171E12]">
            Conceptos esenciales
          </h3>
          {theory.concepts.map((concept) => (
            <ConceptCard key={concept.title} concept={concept} compact />
          ))}
        </div>
      )}

      <div className="space-y-2.5">
        <h3 className="font-display text-sm font-extrabold text-[#171E12]">
          Fórmulas Clave
        </h3>
        <div className="space-y-2.5">
          {theory.formulas.map((f) => (
            <FormulaCard key={f.expression} formula={f} variant="compact" />
          ))}
        </div>
      </div>

      {[theory.workedExample, ...(theory.extraWorkedExamples ?? [])].map((example, exIdx) => (
        <div key={exIdx} className="space-y-3">
          <div className="flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-[#FF9600]" />
            <h3 className="font-display text-sm font-extrabold text-[#171E12]">
              {example.title ?? 'Ejemplo resuelto'}
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-[#171E12] font-medium leading-relaxed">
            <MathText text={example.statement} />
          </p>
          <CircuitDiagram spec={example.diagram} />
          <ol className="space-y-2 text-xs sm:text-sm text-[#3F4A36] list-decimal list-inside">
            {example.steps.map((step, i) => (
              <li key={i} className="leading-snug">
                <SafeMathLine text={step} formulaClassName="text-[#006599]" />
              </li>
            ))}
          </ol>
          <div className="w-full rounded-2xl bg-[#D7FFB8]/80 border-2 border-[#58CC02] px-4 py-2.5 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#2B6C00] shrink-0" />
            <div className="text-sm text-[#1E5000] min-w-0 flex-1 py-0.5 leading-snug">
              {example.resultTex ? (
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  {example.resultTex.split('\\;\\cdot\\;').map((part, pIdx, arr) => (
                    <React.Fragment key={pIdx}>
                      <Formula tex={part.trim()} size="sm" />
                      {pIdx < arr.length - 1 && (
                        <span aria-hidden="true" className="text-[#2B6C00]/70 font-bold">
                          ·
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              ) : (
                <span className="font-mono font-bold">
                  <MathText text={example.result} />
                </span>
              )}
            </div>
          </div>
        </div>
      ))}
    </Drawer>
  );
};
