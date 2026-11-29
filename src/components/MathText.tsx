import React from 'react';
import { SafeMathLine } from './Formula';

interface MathTextProps {
  text: string;
  className?: string;
}

/**
 * Renderiza texto con notación eléctrica unificada en toda la aplicación usando KaTeX:
 * - Ecuaciones completas (con "=") y variables con subíndice sueltas (R1, I2, VA, VT, etc.)
 *   se muestran en KaTeX mediante SafeMathLine.
 */
export const MathText: React.FC<MathTextProps> = ({ text, className }) => {
  return (
    <span className={className}>
      <SafeMathLine text={text} />
    </span>
  );
};
