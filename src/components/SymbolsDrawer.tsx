import React from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { Mascota } from './Mascota';
import { MathText } from './MathText';

interface SymbolsDrawerProps {
  open: boolean;
  onClose: () => void;
}

interface SymbolEntry {
  name: string;
  category: string;
  description: string;
  svg: React.ReactNode;
}

const SYMBOLS: SymbolEntry[] = [
  {
    name: 'Fuente independiente de voltaje',
    category: 'Fuentes',
    description:
      'Entrega una diferencia de potencial fija en CD. El signo (+) indica mayor potencial y (−) menor potencial.',
    svg: (
      <svg viewBox="0 0 64 56" className="w-16 h-14 shrink-0" aria-hidden="true">
        <line x1="32" y1="4" x2="32" y2="12" stroke="#171E12" strokeWidth="2.2" />
        <circle cx="32" cy="28" r="16" fill="#FFFFFF" stroke="#006599" strokeWidth="2.4" />
        <line x1="28" y1="22" x2="36" y2="22" stroke="#006599" strokeWidth="2" strokeLinecap="round" />
        <line x1="32" y1="18" x2="32" y2="26" stroke="#006599" strokeWidth="2" strokeLinecap="round" />
        <line x1="28" y1="35" x2="36" y2="35" stroke="#006599" strokeWidth="2" strokeLinecap="round" />
        <line x1="32" y1="44" x2="32" y2="52" stroke="#171E12" strokeWidth="2.2" />
      </svg>
    ),
  },
  {
    name: 'Fuente independiente de corriente',
    category: 'Fuentes',
    description:
      'Impone una corriente constante en la rama; la flecha indica el sentido del flujo de corriente.',
    svg: (
      <svg viewBox="0 0 64 56" className="w-16 h-14 shrink-0" aria-hidden="true">
        <line x1="32" y1="4" x2="32" y2="12" stroke="#171E12" strokeWidth="2.2" />
        <circle cx="32" cy="28" r="16" fill="#EFF6FF" stroke="#006599" strokeWidth="2.4" />
        <line x1="32" y1="37" x2="32" y2="21" stroke="#006599" strokeWidth="2.2" strokeLinecap="round" />
        <polygon points="32,17 27,24 37,24" fill="#006599" />
        <line x1="32" y1="44" x2="32" y2="52" stroke="#171E12" strokeWidth="2.2" />
      </svg>
    ),
  },
  {
    name: 'Fuente dependiente (voltaje / corriente)',
    category: 'Fuentes',
    description:
      'Se dibuja con un rombo. Su valor depende de otro voltaje o corriente presente en otra parte del circuito.',
    svg: (
      <svg viewBox="0 0 64 56" className="w-16 h-14 shrink-0" aria-hidden="true">
        <line x1="32" y1="4" x2="32" y2="10" stroke="#171E12" strokeWidth="2.2" />
        <polygon points="32,10 49,28 32,46 15,28" fill="#FFF5D6" stroke="#D97D00" strokeWidth="2.3" />
        <line x1="29" y1="22" x2="35" y2="22" stroke="#D97D00" strokeWidth="2" strokeLinecap="round" />
        <line x1="32" y1="19" x2="32" y2="25" stroke="#D97D00" strokeWidth="2" strokeLinecap="round" />
        <line x1="29" y1="34" x2="35" y2="34" stroke="#D97D00" strokeWidth="2" strokeLinecap="round" />
        <line x1="32" y1="46" x2="32" y2="52" stroke="#171E12" strokeWidth="2.2" />
      </svg>
    ),
  },
  {
    name: 'Resistor (Resistencia fija)',
    category: 'Elementos pasivos',
    description:
      'Se opone al paso de la corriente y disipa potencia en forma de calor. Su unidad es el ohmio (Ω).',
    svg: (
      <svg viewBox="0 0 64 56" className="w-16 h-14 shrink-0" aria-hidden="true">
        <path
          d="M 6 28 L 14 28 L 18 19 L 25 37 L 32 19 L 39 37 L 46 19 L 50 28 L 58 28"
          fill="none"
          stroke="#171E12"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: 'Nodo y Tierra (GND = 0 V)',
    category: 'Referencias',
    description:
      'Un nodo es el punto de unión de 2 o más elementos. El símbolo de tierra fija la referencia de 0 V en análisis nodal.',
    svg: (
      <svg viewBox="0 0 64 56" className="w-16 h-14 shrink-0" aria-hidden="true">
        <line x1="10" y1="18" x2="54" y2="18" stroke="#171E12" strokeWidth="2.2" />
        <circle cx="32" cy="18" r="4.5" fill="#006599" />
        <line x1="32" y1="18" x2="32" y2="34" stroke="#171E12" strokeWidth="2.2" />
        <line x1="18" y1="34" x2="46" y2="34" stroke="#2B6C00" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="23" y1="40" x2="41" y2="40" stroke="#2B6C00" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="28" y1="46" x2="36" y2="46" stroke="#2B6C00" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    ),
  },
];

export const SymbolsDrawer: React.FC<SymbolsDrawerProps> = ({ open, onClose }) => {
  useBodyScrollLock(open);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="symbols-drawer-title"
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
                    id="symbols-drawer-title"
                    className="font-display text-lg font-extrabold text-[#171E12]"
                  >
                    Guía de simbología
                  </h2>
                  <p className="text-xs text-[#6F7B64]">
                    Componentes eléctricos
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar guía de simbología"
                className="w-10 h-10 rounded-2xl hover:bg-[#F7F9F5] border-2 border-transparent hover:border-[#E5E7EB] text-[#6F7B64] hover:text-[#171E12] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-3">
              {SYMBOLS.map((item) => (
                <div
                  key={item.name}
                  className="rounded-2xl bg-[#F7F9F5] border-2 border-[#E5E7EB] p-3.5 flex items-center gap-3.5"
                >
                  <div className="rounded-xl bg-white border border-[#E5E7EB] p-1 flex items-center justify-center">
                    {item.svg}
                  </div>
                  <div className="min-w-0 space-y-0.5">
                    <div className="font-display text-sm font-extrabold text-[#171E12] leading-snug">
                      <MathText text={item.name} />
                    </div>
                    <p className="text-xs text-[#3F4A36] leading-relaxed">
                      <MathText text={item.description} />
                    </p>
                  </div>
                </div>
              ))}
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
