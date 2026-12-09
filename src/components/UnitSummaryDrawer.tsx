import React from 'react';
import { BookOpen } from 'lucide-react';
import { Unit } from '../types/circuit';
import { Button } from './atoms';
import { MathText } from './MathText';
import { Drawer, FormulaCard } from './molecules';

interface UnitSummaryDrawerProps {
  unit: Unit | null;
  onClose: () => void;
}

export const UnitSummaryDrawer: React.FC<UnitSummaryDrawerProps> = ({
  unit,
  onClose,
}) => {
  return (
    <Drawer
      open={Boolean(unit)}
      onClose={onClose}
      eyebrow={unit ? `Resumen · Unidad ${unit.id}` : undefined}
      title={unit?.title ?? ''}
      titleId="unit-summary-title"
      closeLabel="Cerrar resumen de unidad"
      leading={
        <span className="w-10 h-10 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center shrink-0">
          <BookOpen className="w-5 h-5" />
        </span>
      }
      footer={
        <Button onClick={onClose} fullWidth size="md">
          Entendido
        </Button>
      }
    >
      {unit && (
        <>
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
                  <FormulaCard key={f.expression} formula={f} variant="default" />
                ))}
              </div>
            </section>
          ))}
        </>
      )}
    </Drawer>
  );
};
