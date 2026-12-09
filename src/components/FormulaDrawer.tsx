import React, { useEffect, useRef } from 'react';
import { CURRICULUM } from '../data/curriculum';
import { Button } from './atoms';
import { Formula } from './Formula';
import { Mascota } from './Mascota';
import { MathText } from './MathText';
import { Drawer, FormulaCard } from './molecules';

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
    <Drawer
      open={open}
      onClose={onClose}
      title="Formulario rápido"
      subtitle="Ecuaciones clave de corriente directa"
      titleId="formula-drawer-title"
      closeLabel="Cerrar formulario"
      leading={<Mascota pose="maestro" size="sm" />}
      scrollContainerRef={scrollContainerRef}
      footer={
        <Button onClick={onClose} fullWidth size="md">
          Volver a la práctica
        </Button>
      }
    >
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
                  <FormulaCard
                    key={`${lvl.id}-${idx}`}
                    formula={f}
                    variant={isCurrent ? 'compact' : 'default'}
                  />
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
    </Drawer>
  );
};
