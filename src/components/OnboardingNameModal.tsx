import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  CircuitBoard,
  Map,
  Star,
  Zap,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { hasDisallowedNameChars, sanitizeStudentName } from '../utils/storage';
import { Mascota } from './Mascota';
import { MathText } from './MathText';

interface OnboardingNameModalProps {
  open: boolean;
  onConfirmName: (name: string) => void;
}

const GUIDE_ITEMS = [
  {
    icon: Map,
    color: 'bg-emerald-100 text-emerald-700',
    title: 'Avanza por el mapa',
    description:
      'El curso tiene 3 unidades y 6 niveles. Cada nivel inicia con una teoría breve y un ejemplo resuelto.',
  },
  {
    icon: CircuitBoard,
    color: 'bg-violet-100 text-violet-700',
    title: 'Apóyate en Teoría, Símbolos y Formulario',
    description:
      'Durante los ejercicios puedes abrir estas guías en la barra superior cuando necesites recordar una fórmula o símbolo.',
  },
  {
    icon: BookOpen,
    color: 'bg-sky-100 text-sky-700',
    title: 'Pistas y paso a paso',
    description:
      'En respuestas numéricas elige la unidad correcta (Ω, V, A o W). Si fallas al primer intento, recibirás una pista.',
  },
  {
    icon: Star,
    color: 'bg-amber-100 text-amber-700',
    title: 'Gana estrellas, XP y logros',
    description:
      'Completa los niveles con precisión para ganar hasta 3 estrellas por nivel y energizar cada unidad.',
  },
] as const;

export const OnboardingNameModal: React.FC<OnboardingNameModalProps> = ({
  open,
  onConfirmName,
}) => {
  const [step, setStep] = useState<'name' | 'guide'>('name');
  const [name, setName] = useState('');
  const [chosenName, setChosenName] = useState('Estudiante');
  const [invalidCharWarning, setInvalidCharWarning] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useBodyScrollLock(open);

  useEffect(() => {
    if (open) {
      setStep('name');
      setName('');
      setChosenName('Estudiante');
      setInvalidCharWarning(false);
      setTimeout(() => inputRef.current?.focus(), 140);
    }
  }, [open]);

  const handleSubmitName = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = sanitizeStudentName(name).trim();
    if (!cleaned) return;
    setChosenName(cleaned);
    setStep('guide');
  };

  const handleContinueAsStudent = () => {
    setChosenName('Estudiante');
    setStep('guide');
  };

  const handleFinishIntro = () => {
    onConfirmName(chosenName);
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
            key={step}
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
            className="relative z-10 w-full max-w-md max-h-[90dvh] rounded-3xl bg-white border-2 border-stone-200 shadow-2xl overflow-hidden flex flex-col"
          >
            <div className="overflow-y-auto p-6 sm:p-8 space-y-6">
            {step === 'name' ? (
              <>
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

                <form onSubmit={handleSubmitName} className="space-y-4">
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
                      onChange={(e) => {
                        const raw = e.target.value;
                        setInvalidCharWarning(hasDisallowedNameChars(raw));
                        setName(sanitizeStudentName(raw));
                      }}
                      placeholder="Ej. Marco, Ana, Equipo 3..."
                      className="w-full rounded-2xl border-2 border-stone-200 px-4 py-3 text-base font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                    />
                    {invalidCharWarning ? (
                      <p className="text-xs font-semibold text-amber-700 flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        Solo se permiten letras, números, espacios y guiones.
                      </p>
                    ) : (
                      <p className="text-[11px] text-slate-400">
                        Solo letras, números y espacios (máx. 32 caracteres).
                      </p>
                    )}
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
                    <span>Siguiente</span>
                    <ArrowRight className="w-5 h-5" />
                  </button>

                  <button
                    type="button"
                    onClick={handleContinueAsStudent}
                    className="w-full py-2 text-xs font-display font-bold text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
                  >
                    Continuar como Estudiante
                  </button>
                </form>
              </>
            ) : (
              <>
                <div className="flex flex-col items-center text-center space-y-2">
                  <Mascota pose="bienvenida" size="sm" className="w-16" />
                  <h1
                    id="onboarding-name-title"
                    className="font-display text-xl sm:text-2xl font-black text-slate-900"
                  >
                    ¡Hola, {chosenName}! Así funciona DidactiCables
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Una guía rápida de 10 segundos antes de empezar tu primer circuito:
                  </p>
                </div>

                <ul className="space-y-2.5">
                  {GUIDE_ITEMS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <li
                        key={item.title}
                        className="rounded-2xl bg-stone-50 border border-stone-200 p-3 flex items-start gap-3"
                      >
                        <span
                          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${item.color}`}
                        >
                          <Icon className="w-4 h-4" />
                        </span>
                        <div className="min-w-0 space-y-0.5">
                          <div className="font-display text-xs sm:text-sm font-extrabold text-slate-900 leading-snug">
                            {item.title}
                          </div>
                          <p className="text-xs text-slate-600 leading-relaxed">
                            <MathText text={item.description} />
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ul>

                <button
                  type="button"
                  onClick={handleFinishIntro}
                  autoFocus
                  className="duo-btn-green w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 text-base cursor-pointer"
                >
                  <span>¡Empezar ahora!</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </>
            )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
