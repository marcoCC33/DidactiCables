import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Zap } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';

interface OnboardingNameModalProps {
  open: boolean;
  onConfirmName: (name: string) => void;
}

export const OnboardingNameModal: React.FC<OnboardingNameModalProps> = ({
  open,
  onConfirmName,
}) => {
  const [name, setName] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useBodyScrollLock(open);

  useEffect(() => {
    if (open) {
      setName('');
      setTimeout(() => inputRef.current?.focus(), 140);
    }
  }, [open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = name.trim();
    if (!cleaned) return;
    onConfirmName(cleaned);
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="onboarding-name-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
            className="relative z-10 w-full max-w-md rounded-3xl bg-white border-2 border-stone-200 p-6 sm:p-8 shadow-2xl space-y-6"
          >
            <div className="flex flex-col items-center text-center space-y-3">
              <span className="w-14 h-14 rounded-2xl bg-emerald-500 border-b-4 border-emerald-700 text-white flex items-center justify-center">
                <Zap className="w-7 h-7 fill-current" />
              </span>
              <h1
                id="onboarding-name-title"
                className="font-display text-2xl font-black text-slate-900"
              >
                ¡Bienvenido a DidactiCables!
              </h1>
              <p className="text-sm text-slate-600 leading-relaxed">
                Antes de comenzar tu recorrido por Circuitos Eléctricos en Corriente
                Directa, dinos cómo quieres que te llamemos.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="student-name-input"
                  className="block font-display text-xs font-extrabold uppercase tracking-wider text-slate-600"
                >
                  Tu nombre o apodo
                </label>
                <input
                  ref={inputRef}
                  id="student-name-input"
                  type="text"
                  maxLength={32}
                  autoComplete="given-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ej. Marco, Ana, Equipo 3..."
                  className="w-full rounded-2xl border-2 border-stone-200 px-4 py-3 text-base font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>

              <button
                type="submit"
                disabled={name.trim().length === 0}
                className={`w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 text-base ${
                  name.trim().length > 0
                    ? 'duo-btn-green cursor-pointer'
                    : 'rounded-2xl font-display font-extrabold bg-stone-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                <span>Comenzar aprendizaje</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => onConfirmName('Estudiante')}
                className="w-full py-2 text-xs font-display font-bold text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
              >
                Continuar como Estudiante
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
