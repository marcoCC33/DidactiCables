import React from 'react';
import { BookOpen } from 'lucide-react';
import { CURRICULUM } from '../data/curriculum';
import { Formula } from '../components/Formula';
import { Mascota } from '../components/Mascota';
import { MathText } from '../components/MathText';
import { FormulaCard } from '../components/molecules';

const UNIT_BADGE = {
  green: 'bg-emerald-600 text-white',
  blue: 'bg-sky-600 text-white',
  purple: 'bg-violet-600 text-white',
} as const;

export const FormulasPage: React.FC = () => {
  return (
    <div className="space-y-6 pb-24 lg:pb-12">
      <header className="flex items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 font-display text-xs font-extrabold uppercase tracking-wider text-emerald-700">
            <BookOpen className="w-4 h-4" />
            <span>Referencia rápida</span>
          </div>
          <h1 className="font-display text-2xl font-black text-slate-900">
            Formulario de Corriente Directa
          </h1>
        </div>

        <Mascota pose="maestro" size="sm" />
      </header>

      <div className="space-y-6">
        {CURRICULUM.map((unit) => (
          <section key={unit.id} className="space-y-3">
            <div className="flex items-center gap-2.5">
              <span
                className={`px-2.5 py-0.5 rounded-full font-display text-[11px] font-extrabold uppercase tracking-wider ${UNIT_BADGE[unit.accentColor]}`}
              >
                Unidad {unit.id}
              </span>
              <h2 className="font-display text-base font-extrabold text-slate-900">
                {unit.title}
              </h2>
            </div>

            <div className="space-y-3">
              {unit.levels.map((lvl) =>
                lvl.theory.formulas.map((f, idx) => (
                  <FormulaCard
                    key={`${lvl.id}-${idx}`}
                    formula={f}
                    variant="unit"
                    accentColor={unit.accentColor}
                  />
                ))
              )}
            </div>
          </section>
        ))}

        <section className="space-y-3">
          <div className="flex items-center gap-2.5">
            <span className="px-2.5 py-0.5 rounded-full font-display text-[11px] font-extrabold uppercase tracking-wider bg-stone-100 text-slate-700">
              Referencia
            </span>
            <h2 className="font-display text-base font-extrabold text-slate-900">
              Unidades de medida y conversión
            </h2>
          </div>

          <div className="rounded-2xl bg-white border border-stone-200 p-4 sm:p-5 space-y-2">
            <div className="font-display text-xs font-extrabold uppercase tracking-wider text-slate-500">
              Unidades del Sistema Internacional
            </div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm sm:text-base text-slate-800">
              <Formula tex="V\;(\text{Voltios})" size="sm" />
              <span className="text-slate-400">·</span>
              <Formula tex="I\;(\text{Amperios, A})" size="sm" />
              <span className="text-slate-400">·</span>
              <Formula tex="R\;(\text{Ohmios, }\Omega)" size="sm" />
              <span className="text-slate-400">·</span>
              <Formula tex="P\;(\text{Vatios, W})" size="sm" />
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-stone-200 p-4 sm:p-5 space-y-3">
            <div className="font-display text-xs font-extrabold uppercase tracking-wider text-slate-500">
              Conversión rápida a unidades base
            </div>
            <div className="overflow-x-auto rounded-xl border border-stone-200 bg-white">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="bg-stone-50 border-b border-stone-200">
                    <th className="px-3.5 py-2.5 font-display font-extrabold text-slate-900 whitespace-nowrap">
                      Prefijo
                    </th>
                    <th className="px-3.5 py-2.5 font-display font-extrabold text-slate-900">
                      Para pasar a unidad base
                    </th>
                    <th className="px-3.5 py-2.5 font-display font-extrabold text-slate-900 whitespace-nowrap">
                      Ejemplo
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 text-slate-700">
                  <tr>
                    <td className="px-3.5 py-2.5 font-semibold text-slate-900 whitespace-nowrap">
                      k (kilo)
                    </td>
                    <td className="px-3.5 py-2.5">Multiplica por 1,000</td>
                    <td className="px-3.5 py-2.5 whitespace-nowrap">
                      <MathText text="2 kΩ = 2,000 Ω" />
                    </td>
                  </tr>
                  <tr>
                    <td className="px-3.5 py-2.5 font-semibold text-slate-900 whitespace-nowrap">
                      m (mili)
                    </td>
                    <td className="px-3.5 py-2.5">Divide entre 1,000</td>
                    <td className="px-3.5 py-2.5 whitespace-nowrap">
                      <MathText text="500 mA = 0.5 A" />
                    </td>
                  </tr>
                  <tr>
                    <td className="px-3.5 py-2.5 font-semibold text-slate-900 whitespace-nowrap">
                      µ (micro)
                    </td>
                    <td className="px-3.5 py-2.5">Divide entre 1,000,000</td>
                    <td className="px-3.5 py-2.5 whitespace-nowrap">
                      <MathText text="500 µA = 0.0005 A" />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
