import React from 'react';
import { ArrowRight, FastForward, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { buildUnitSkipExamQuestions } from '../../../domain/curriculum/examBuilder';
import { Unit } from '../../../types/circuit';
import { Button, IconButton } from '../../atoms';

interface SkipExamConfirmModalProps {
  unit: Unit | null;
  onClose: () => void;
  onConfirmStart: (unitId: number) => void;
}

export const SkipExamConfirmModal: React.FC<SkipExamConfirmModalProps> = ({
  unit,
  onClose,
  onConfirmStart,
}) => {
  const questionsCount = unit ? buildUnitSkipExamQuestions(unit.id).length : 0;
  const requiredCount = Math.ceil(questionsCount * 0.75);

  return (
    <AnimatePresence>
      {unit && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="skip-unit-confirm-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/45 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
            className="relative z-10 w-full max-w-md rounded-3xl bg-white border-2 border-stone-200 p-6 sm:p-7 shadow-2xl space-y-5"
          >
            <div className="flex items-start justify-between gap-3">
              <span className="w-12 h-12 rounded-2xl bg-amber-100 border border-amber-200 text-amber-700 flex items-center justify-center shrink-0">
                <FastForward className="w-6 h-6" />
              </span>
              <IconButton size="sm" onClick={onClose} aria-label="Cerrar confirmación">
                <X className="w-4 h-4" />
              </IconButton>
            </div>

            <div className="space-y-2">
              <p className="font-display text-xs font-extrabold uppercase tracking-wider text-amber-700">
                Examen de ubicación · Unidad {unit.id}
              </p>
              <h3
                id="skip-unit-confirm-title"
                className="font-display text-xl font-black text-slate-900"
              >
                ¿Deseas saltar a {unit.title}?
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Para desbloquear esta unidad sin completar los niveles previos, debes presentar un
                examen que evalúa tus conocimientos de las unidades anteriores.
              </p>
            </div>

            <div className="rounded-2xl bg-stone-50 border border-stone-200 p-4 space-y-1.5 text-xs sm:text-sm text-slate-700">
              <div>
                • <strong>{questionsCount} reactivos</strong> de las unidades previas.
              </div>
              <div>• 1 solo intento por pregunta (sin pistas).</div>
              <div>
                • Necesitas al menos{' '}
                <strong>
                  {requiredCount}/{questionsCount} aciertos
                </strong>{' '}
                (75%) para desbloquear.
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-2.5 pt-1">
              <Button
                variant="amber"
                onClick={() => {
                  const id = unit.id;
                  onClose();
                  onConfirmStart(id);
                }}
                className="w-full sm:flex-1 py-3 px-5 text-sm"
              >
                <span>Comenzar examen</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button
                variant="surface"
                onClick={onClose}
                className="w-full sm:w-auto py-3 px-5 text-sm text-slate-600"
              >
                Cancelar
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
