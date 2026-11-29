import React from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CURRICULUM } from '../data/curriculum';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { Formula, FormulaList } from './Formula';
import { Mascota } from './Mascota';
import { MathText } from './MathText';

interface FormulaDrawerProps {
  open: boolean;
  onClose: () => void;
  activeUnitId?: number;
}

export const FormulaDrawer: React.FC<FormulaDrawerProps> = ({
  open,
  onClose,
  activeUnitId,
}) => {
  useBodyScrollLock(open);
  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="formula-drawer-title"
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
            className="relative z-10 w-full max-w-md bg-white h-full shadow-2xl flex flex-col border-l-2 border-[#E5E7EB]"
          >
            <div className="px-6 py-5 border-b-2 border-[#E5E7EB] flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <Mascota pose="teoria" size="sm" className="w-12 sm:w-14" />
                <div>
                  <h2
                    id="formula-drawer-title"
                    className="font-display text-lg font-extrabold text-[#171E12]"
                  >
                    Formulario rápido
                  </h2>
                  <p className="text-xs text-[#6F7B64]">
                    Ecuaciones clave de corriente directa
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar formulario"
                className="w-10 h-10 rounded-2xl hover:bg-[#F7F9F5] border-2 border-transparent hover:border-[#E5E7EB] text-[#6F7B64] hover:text-[#171E12] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {CURRICULUM.map((unit) => {
                const isCurrent = activeUnitId === unit.id;
                return (
                  <section key={unit.id} className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-sm font-extrabold text-[#171E12]">
                        Unidad {unit.id} · {unit.title}
                      </h3>
                      {isCurrent && (
                        <span className="font-display text-xs font-extrabold text-[#2B6C00]">
                          Unidad actual
                        </span>
                      )}
                    </div>

                    <div className="space-y-2.5">
                      {unit.levels.map((lvl) =>
                        lvl.theory.formulas.map((f, idx) => (
                          <div
                            key={`${lvl.id}-${idx}`}
                            className={`rounded-2xl p-4 border-2 ${
                              isCurrent
                                ? 'bg-[#D2ECFF]/45 border-[#1CB0F6]/60'
                                : 'bg-[#F7F9F5] border-[#E5E7EB]'
                            }`}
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
                                <div className="mt-0.5 text-xs text-[#3F4A36] leading-relaxed">
                                  <MathText text={f.note} />
                                </div>
                              </>
                            )}
                          </div>
                        ))
                      )}
                    </div>
                  </section>
                );
              })}

              <div className="rounded-2xl bg-[#EEF4E8] border-2 border-[#DAE7CC] p-4 text-xs text-[#1E5000] space-y-2">
                <div className="font-display font-extrabold text-[#1E5000]">
                  Unidades del Sistema Internacional
                </div>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-[#1E5000]">
                  <Formula tex="V\;(\text{Voltios})" variant="inline" />
                  <span>·</span>
                  <Formula tex="I\;(\text{Amperios, A})" variant="inline" />
                  <span>·</span>
                  <Formula tex="R\;(\text{Ohmios, }\Omega)" variant="inline" />
                  <span>·</span>
                  <Formula tex="P\;(\text{Vatios, W})" variant="inline" />
                </div>
              </div>

              <div className="rounded-2xl bg-[#F7F9F5] border-2 border-[#E5E7EB] p-4 text-xs text-[#3F4A36] space-y-2.5">
                <div className="font-display font-extrabold text-[#171E12]">
                  Conversión de unidades (múltiplos y submúltiplos)
                </div>
                <ul className="divide-y divide-slate-200/70 text-[13px] text-[#171E12]">
                  <li className="py-1.5 first:pt-0 last:pb-0">
                    <Formula
                      tex="\text{k}\Omega \leftrightarrow \Omega:\quad \text{k}\Omega \to \Omega\;(\times\,1{,}000) \;\cdot\; \Omega \to \text{k}\Omega\;(\div\,1{,}000)"
                      variant="inline"
                    />
                  </li>
                  <li className="py-1.5 first:pt-0 last:pb-0">
                    <Formula
                      tex="\text{mA} \leftrightarrow \text{A}:\quad \text{mA} \to \text{A}\;(\div\,1{,}000) \;\cdot\; \text{A} \to \text{mA}\;(\times\,1{,}000)"
                      variant="inline"
                    />
                  </li>
                  <li className="py-1.5 first:pt-0 last:pb-0">
                    <Formula
                      tex="\text{mV},\,\text{mW}:\quad \text{mili} \to \text{base}\;(\div\,1{,}000) \;\cdot\; \text{base} \to \text{mili}\;(\times\,1{,}000)"
                      variant="inline"
                    />
                  </li>
                  <li className="py-1.5 first:pt-0 last:pb-0">
                    <Formula
                      tex="\text{M (mega)}:\quad \text{base} \to \text{M}\;(\div\,1{,}000{,}000) \;\cdot\; \text{k} \to \text{M}\;(\div\,1{,}000)"
                      variant="inline"
                    />
                  </li>
                </ul>
              </div>
            </div>

            <div className="p-4 border-t-2 border-[#E5E7EB] bg-[#F7F9F5]">
              <button
                type="button"
                onClick={onClose}
                className="duo-btn-green w-full py-3 px-6 text-sm cursor-pointer"
              >
                Volver a la práctica
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
