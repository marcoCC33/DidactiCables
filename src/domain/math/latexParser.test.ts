import { describe, expect, it } from 'vitest';
import { parseMathLine, tryConvertPureEquationToTex } from './latexParser';

describe('latexParser', () => {
  describe('tryConvertPureEquationToTex', () => {
    it('converts Ohm law and multiplication operators to valid LaTeX', () => {
      const tex = tryConvertPureEquationToTex('V = I · R');
      expect(tex).toBe('V = I \\cdot  R');
    });

    it('converts slashes and division symbols to \\frac', () => {
      expect(tryConvertPureEquationToTex('I = 12 V / 4 Ω')).toContain('\\frac{12\\,\\text{V}}{4\\,\\Omega}');
      expect(tryConvertPureEquationToTex('I = 12 ÷ 4')).toContain('\\frac{12}{4}');
    });

    it('converts square roots and subscripts', () => {
      const sqrtTex = tryConvertPureEquationToTex('I = √(P / R)');
      expect(sqrtTex).toBe('I = \\sqrt{\\frac{P}{R}}');

      const subTex = tryConvertPureEquationToTex('Req = R1 + R2');
      expect(subTex).toBe('R_{eq} = R_{1} + R_{2}');

      const explicitSub = tryConvertPureEquationToTex('I_in = I_out');
      expect(explicitSub).toBe('I_{\\text{in}} = I_{\\text{out}}');
    });

    it('rejects Spanish prose or strings without "="', () => {
      expect(tryConvertPureEquationToTex('La corriente en el nodo es igual')).toBeNull();
      expect(tryConvertPureEquationToTex('R1 + R2')).toBeNull();
    });
  });

  describe('parseMathLine', () => {
    it('tokenizes mixed prose, inline equations, and standalone variables/units', () => {
      const pieces = parseMathLine('Con R1 = 6 Ω y 500 mA en VT.');
      const texValues = pieces.filter((p) => p.kind === 'tex').map((p) => p.value);
      expect(texValues).toContain('R_{1} = 6\\,\\Omega');
      expect(texValues).toContain('500\\,\\text{mA}');
      expect(texValues).toContain('V_{T}');
    });

    it('does not convert "Opción A" or "Nodo A" into the Ampere unit', () => {
      const pieces = parseMathLine('Selecciona la Opción A en el Nodo A.');
      const texValues = pieces.filter((p) => p.kind === 'tex').map((p) => p.value);
      expect(texValues).toEqual([]);
    });
  });
});
