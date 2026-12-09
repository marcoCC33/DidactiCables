import React from 'react';
import { Button } from './atoms';
import { Mascota } from './Mascota';
import { MathText } from './MathText';
import { Drawer } from './molecules';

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
      'Entrega un voltaje fijo (como una pila o batería). El signo (+) indica el polo positivo y (−) el negativo.',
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
      'Mantiene una corriente fija en su rama. La flecha muestra hacia dónde circula la corriente.',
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
  return (
    <Drawer
      open={open}
      onClose={onClose}
      title="Guía de simbología"
      subtitle="Componentes eléctricos"
      titleId="symbols-drawer-title"
      closeLabel="Cerrar guía de simbología"
      leading={<Mascota pose="teoria" size="sm" />}
      bodyClassName="p-5 space-y-3"
      footer={
        <Button onClick={onClose} fullWidth size="md">
          Volver a la práctica
        </Button>
      }
    >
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
    </Drawer>
  );
};
