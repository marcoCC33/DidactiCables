import React, { useEffect, useRef } from 'react';
import { X, Zap } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CURRICULUM } from '../data/curriculum';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { Formula, FormulaList, LabeledFormulaList } from './Formula';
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
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const unitSectionRefs = useRef<Record<number, HTMLElement | null>>({});

  useEffect(() => {
    if (!open || !activeUnitId) return;
    const rafId = window.requestAnimationFrame(() => {
      const container = scrollContainerRef.current;
      const target = unitSectionRefs.current[activeUnitId];
      if (container && target) {
        container.scrollTo({
          top: Math.max(0, target.offsetTop - 24),
          behavior: 'auto',
        });
      }
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [open, activeUnitId]);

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
            className="fixed inset-0 bg-[#171E12]/35"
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
                <Mascota pose="maestro" size="sm" />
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

            <div ref={scrollContainerRef} className="relative flex-1 overflow-y-auto p-6 space-y-6">
              {CURRICULUM.map((unit) => {
                const isCurrent = activeUnitId === unit.id;
                return (
                  <section
                    key={unit.id}
                    ref={(el) => {
                      unitSectionRefs.current[unit.id] = el;
                    }}
                    className="space-y-3"
                  >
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
                                <ol className="space-y-2 text-xs text-[#171E12] leading-relaxed">
                                  {f.steps.map((step, sIdx) => (
                                    <li key={sIdx} className="flex items-start gap-2.5">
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
                              <div className="space-y-2.5">
                                <div className="font-display text-sm font-extrabold text-[#171E12]">
                                  <MathText text={f.label} />
                                </div>
                                <LabeledFormulaList
                                  items={f.labeledFormulas}
                                  colorClassName="text-[#006599]"
                                />
                                {f.keyRule && (
                                  <div className="rounded-xl bg-white/85 border border-[#1CB0F6]/40 px-3 py-2 flex items-center gap-2 text-xs font-medium text-[#004B73]">
                                    <Zap className="w-3.5 h-3.5 text-[#006599] shrink-0" />
                                    <span>
                                      <MathText text={f.keyRule} />
                                    </span>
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
                                <div className="mt-2 font-display text-xs font-extrabold text-[#171E12]">
                                  <MathText text={f.label} />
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

              <section className="space-y-3">
                <h3 className="font-display text-sm font-extrabold text-[#171E12]">
                  Unidades de medida y conversión
                </h3>

                <div className="rounded-2xl bg-[#EEF4E8] border-2 border-[#DAE7CC] p-4 text-xs text-[#1E5000] space-y-2">
                  <div className="font-display font-extrabold text-[#1E5000]">
                    Unidades del Sistema Internacional
                  </div>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-[#1E5000]">
                    <Formula tex="V\;(\text{Voltios})" size="sm" />
                    <span>·</span>
                    <Formula tex="I\;(\text{Amperios, A})" size="sm" />
                    <span>·</span>
                    <Formula tex="R\;(\text{Ohmios, }\Omega)" size="sm" />
                    <span>·</span>
                    <Formula tex="P\;(\text{Vatios, W})" size="sm" />
                  </div>
                </div>

                <div className="rounded-2xl bg-[#F7F9F5] border-2 border-[#E5E7EB] p-4 space-y-2.5">
                  <div className="font-display text-xs font-extrabold text-[#171E12]">
                    Conversión rápida a unidades base
                  </div>
                  <div className="overflow-x-auto rounded-xl border border-[#E5E7EB] bg-white">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="bg-[#EEF4E8]/80 border-b border-[#E5E7EB]">
                          <th className="px-2.5 py-2 font-display font-extrabold text-[#171E12] whitespace-nowrap">
                            Prefijo
                          </th>
                          <th className="px-2.5 py-2 font-display font-extrabold text-[#171E12]">
                            A unidad base
                          </th>
                          <th className="px-2.5 py-2 font-display font-extrabold text-[#171E12] whitespace-nowrap">
                            Ejemplo
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E5E7EB] text-[#3F4A36]">
                        <tr>
                          <td className="px-2.5 py-2 font-semibold text-[#171E12] whitespace-nowrap">
                            k (kilo)
                          </td>
                          <td className="px-2.5 py-2">Multiplica por 1,000</td>
                          <td className="px-2.5 py-2 whitespace-nowrap">
                            <MathText text="2 kΩ = 2,000 Ω" />
                          </td>
                        </tr>
                        <tr>
                          <td className="px-2.5 py-2 font-semibold text-[#171E12] whitespace-nowrap">
                            m (mili)
                          </td>
                          <td className="px-2.5 py-2">Divide entre 1,000</td>
                          <td className="px-2.5 py-2 whitespace-nowrap">
                            <MathText text="500 mA = 0.5 A" />
                          </td>
                        </tr>
                        <tr>
                          <td className="px-2.5 py-2 font-semibold text-[#171E12] whitespace-nowrap">
                            µ (micro)
                          </td>
                          <td className="px-2.5 py-2">Divide entre 1,000,000</td>
                          <td className="px-2.5 py-2 whitespace-nowrap">
                            <MathText text="500 µA = 0.0005 A" />
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </section>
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
