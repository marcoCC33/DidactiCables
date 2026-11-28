import React from 'react';

interface MathTextProps {
  text: string;
  className?: string;
}

/**
 * Renderiza notación eléctrica y matemática con subíndices y superíndices reales HTML
 * (ej. R1 → R₁, Req → Rₑq, Vs1 → Vₛ₁, VA → Vₐ, IT → Iₜ, I_entran → Iₑₙₜᵣₐₙ, V² → V²).
 */
const MATH_TOKEN_REGEX =
  /(\b(?:R|V|I|P)_(?:[a-zA-Z0-9]+)\b|\b(?:Req|Rx|R23|R1|R2|R3|Vs1|Vs2|Vs|Vx|VA|Vext|V1|V2|V3|IT|Is|I1|I2|I3|I4)\b|\^[0-9]+)/g;

export const MathText: React.FC<MathTextProps> = ({ text, className }) => {
  const parts = text.split(MATH_TOKEN_REGEX);

  return (
    <span className={className}>
      {parts.map((part, idx) => {
        if (!part) return null;

        // Explicit underscore subscript: I_entran, V_malla, I_nodo
        const underscoreMatch = part.match(/^([RVIP])_([a-zA-Z0-9]+)$/);
        if (underscoreMatch) {
          return (
            <React.Fragment key={idx}>
              {underscoreMatch[1]}
              <sub className="text-[0.72em] leading-none font-semibold">
                {underscoreMatch[2]}
              </sub>
            </React.Fragment>
          );
        }

        // Caret exponent: ^2
        if (part.startsWith('^')) {
          return (
            <sup key={idx} className="text-[0.72em] leading-none font-semibold">
              {part.slice(1)}
            </sup>
          );
        }

        // Standard circuit variables with subscript: R1, Req, Vs1, VA, IT, I2...
        const varMatch = part.match(/^(R|V|I)(eq|x|23|s1|s2|s|A|ext|T|[1-4])$/);
        if (varMatch) {
          return (
            <React.Fragment key={idx}>
              {varMatch[1]}
              <sub className="text-[0.72em] leading-none font-semibold">
                {varMatch[2]}
              </sub>
            </React.Fragment>
          );
        }

        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </span>
  );
};
