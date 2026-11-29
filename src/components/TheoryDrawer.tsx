import React from 'react';
import { BookText, CheckCircle2, Lightbulb, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { Level, Unit } from '../types/circuit';
import { CircuitDiagram } from './CircuitDiagram';
import { Formula, FormulaList, SafeMathLine } from './Formula';
import { MathText } from './MathText';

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
  useBodyScrollLock(open);
  const { theory } = level;

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="theory-drawer-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#171E12]/40 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.25, ease: [0.2, 0, 0, 1] }}
            className="relative z-10 w-full max-w-lg bg-white h-full shadow-2xl flex flex-col border-l-2 border-[#E5E7EB]"
          >
            <div className="px-6 py-5 border-b-2 border-[#E5E7EB] flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <span className="w-10 h-10 rounded-2xl bg-[#D7FFB8] border-2 border-[#58CC02]/60 text-[#2B6C00] flex items-center justify-center shrink-0">
                  <BookText className="w-5 h-5" />
                </span>
                <div>
                  <h2
                    id="theory-drawer-title"
                    className="font-display text-lg font-extrabold text-[#171E12]"
                  >
                    Resumen de teoría
                  </h2>
                  <p className="text-xs text-[#6F7B64]">
                    Unidad {unit.id} · Nivel {level.id}: {level.title}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar resumen de teoría"
                className="w-10 h-10 rounded-2xl hover:bg-[#F7F9F5] border-2 border-transparent hover:border-[#E5E7EB] text-[#6F7B64] hover:text-[#171E12] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <p className="text-sm text-[#3F4A36] leading-relaxed">
                <MathText text={theory.intro} />
              </p>

              {/* Key concepts */}
              <div className="space-y-2.5">
                <h3 className="font-display text-sm font-extrabold text-[#171E12]">
                  Conceptos esenciales
                </h3>
                {theory.concepts.map((concept) => (
                  <div
                    key={concept.title}
                    className="rounded-2xl bg-[#F7F9F5] border-2 border-[#E5E7EB] p-4 space-y-1"
                  >
                    <div className="font-display text-sm font-extrabold text-[#171E12]">
                      <MathText text={concept.title} />
                    </div>
                    <p className="text-xs sm:text-sm text-[#3F4A36] leading-relaxed">
                      <MathText text={concept.description} />
                    </p>
                  </div>
                ))}
              </div>

              {/* Formulas */}
              <div className="space-y-2.5">
                <h3 className="font-display text-sm font-extrabold text-[#171E12]">
                  Fórmulas del nivel
                </h3>
                <div className="space-y-2.5">
                  {theory.formulas.map((f) => (
                    <div
                      key={f.expression}
                      className="rounded-2xl bg-[#D2ECFF]/45 border-2 border-[#1CB0F6]/50 p-4 min-w-0"
                    >
                      {f.steps && f.steps.length > 0 ? (
                        <div className="space-y-2">
                          <div className="font-display text-sm font-extrabold text-[#006599]">
                            {f.label}
                          </div>
                          <ol className="list-decimal list-inside space-y-1 text-xs text-[#171E12] leading-relaxed">
                            {f.steps.map((step, sIdx) => (
                              <li key={sIdx}>
                                <MathText text={step} />
                              </li>
                            ))}
                          </ol>
                          <div className="text-[11px] text-[#3F4A36] leading-relaxed pt-1 border-t border-slate-200/70">
                            {f.note}
                          </div>
                        </div>
                      ) : (
                        <>
                          {f.texList && f.texList.length > 0 ? (
                            <FormulaList formulas={f.texList} colorClassName="text-[#006599]" />
                          ) : (
                            <Formula tex={f.expression} variant="primary" className="text-[#006599]" />
                          )}
                          <div className="mt-2 font-display text-xs font-extrabold text-[#171E12]">
                            <MathText text={f.label} />
                          </div>
                          <div className="text-xs text-[#3F4A36] leading-relaxed">
                            <MathText text={f.note} />
                          </div>
                        </>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Worked example */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Lightbulb className="w-4 h-4 text-[#FF9600]" />
                  <h3 className="font-display text-sm font-extrabold text-[#171E12]">
                    Ejemplo resuelto
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-[#171E12] font-medium leading-relaxed">
                  <MathText text={theory.workedExample.statement} />
                </p>
                <CircuitDiagram spec={theory.workedExample.diagram} />
                <ol className="space-y-2 text-xs sm:text-sm text-[#3F4A36] list-decimal list-inside">
                  {theory.workedExample.steps.map((step, i) => (
                    <li key={i} className="leading-snug">
                      <SafeMathLine text={step} formulaClassName="text-[#006599]" />
                    </li>
                  ))}
                </ol>
                <div className="rounded-2xl bg-[#D7FFB8]/80 border-2 border-[#58CC02] px-4 py-2.5 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2B6C00] shrink-0" />
                  <span className="text-sm text-[#1E5000] min-w-0">
                    {theory.workedExample.resultTex ? (
                      <Formula tex={theory.workedExample.resultTex} variant="inline" />
                    ) : (
                      <span className="font-mono font-bold">
                        <MathText text={theory.workedExample.result} />
                      </span>
                    )}
                  </span>
                </div>
              </div>
            </div>

            <div className="p-4 border-t-2 border-[#E5E7EB] bg-[#F7F9F5]">
              <button
                type="button"
                onClick={onClose}
                className="duo-btn-green w-full py-3 px-6 text-sm cursor-pointer"
              >
                Seguir con el ejercicio
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
