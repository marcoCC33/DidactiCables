import React from 'react';
import { BookOpen, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { Unit } from '../types/circuit';
import { Formula, FormulaList, LabeledFormulaList } from './Formula';
import { MathText } from './MathText';

interface UnitSummaryDrawerProps {
  unit: Unit | null;
  onClose: () => void;
}

export const UnitSummaryDrawer: React.FC<UnitSummaryDrawerProps> = ({
  unit,
  onClose,
}) => {
  useBodyScrollLock(Boolean(unit));
  return (
    <AnimatePresence>
      {unit && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="unit-summary-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/35"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.24, ease: [0.2, 0, 0, 1] }}
            className="relative z-10 w-full max-w-md bg-white h-full shadow-2xl flex flex-col border-l border-stone-200"
          >
            <div className="px-6 py-5 border-b border-stone-200 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <span className="w-10 h-10 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center shrink-0">
                  <BookOpen className="w-5 h-5" />
                </span>
                <div>
                  <p className="font-display text-[11px] font-extrabold uppercase tracking-wider text-emerald-700">
                    Resumen · Unidad {unit.id}
                  </p>
                  <h2
                    id="unit-summary-title"
                    className="font-display text-lg font-black text-slate-900"
                  >
                    {unit.title}
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar resumen de unidad"
                className="w-10 h-10 rounded-xl hover:bg-stone-100 text-slate-500 hover:text-slate-900 flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <p className="text-sm text-slate-600 leading-relaxed">{unit.description}</p>

              {unit.levels.map((lvl) => (
                <section key={lvl.id} className="space-y-3">
                  <h3 className="font-display text-base font-extrabold text-slate-900">
                    Nivel {lvl.id}: {lvl.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    <MathText text={lvl.theory.intro} />
                  </p>
                  <div className="space-y-2.5">
                    {lvl.theory.formulas.map((f) => (
                      <div
                        key={f.expression}
                        className="rounded-xl bg-stone-50 border border-stone-200 px-4 py-3 min-w-0"
                      >
                        {f.steps && f.steps.length > 0 ? (
                          <div className="space-y-1.5">
                            <div className="font-display text-xs font-extrabold text-[#006599]">
                              {f.label}
                            </div>
                            <ol className="space-y-2 text-xs text-slate-700 leading-relaxed">
                              {f.steps.map((step, sIdx) => (
                                <li key={sIdx} className="flex items-start gap-2">
                                  <span className="w-5 h-5 rounded-full bg-[#D2ECFF]/70 border border-[#1CB0F6]/50 text-[#006599] font-mono text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                                    {sIdx + 1}
                                  </span>
                                  <span className="min-w-0">
                                    <MathText text={step} />
                                  </span>
                                </li>
                              ))}
                            </ol>
                          </div>
                        ) : f.labeledFormulas && f.labeledFormulas.length > 0 ? (
                          <div className="space-y-2">
                            <div className="font-display text-xs font-extrabold text-slate-800">
                              <MathText text={f.label} />
                            </div>
                            <LabeledFormulaList
                              items={f.labeledFormulas}
                              colorClassName="text-[#006599]"
                            />
                            {f.keyRule && (
                              <div className="rounded-lg bg-sky-50 border border-sky-200 px-3 py-1.5 text-xs font-medium text-sky-900">
                                <MathText text={f.keyRule} />
                              </div>
                            )}
                          </div>
                        ) : (
                          <>
                            {f.texList && f.texList.length > 0 ? (
                              <FormulaList formulas={f.texList} colorClassName="text-[#006599]" />
                            ) : (
                              <Formula
                                tex={f.expression}
                                size="md"
                                displayMode
                                className="text-[#006599]"
                              />
                            )}
                            <div className="text-xs font-semibold text-slate-700 mt-1.5">{f.label}</div>
                          </>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            <div className="p-4 border-t border-stone-200 bg-stone-50">
              <button
                type="button"
                onClick={onClose}
                className="duo-btn-green w-full py-3 px-6 text-sm cursor-pointer"
              >
                Entendido
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
