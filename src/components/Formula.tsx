import React, { useMemo } from 'react';
import katex from 'katex';

export interface FormulaProps {
  tex: string;
  variant?: 'primary' | 'secondary' | 'inline';
  displayMode?: boolean;
  className?: string;
}

const VARIANT_CLASSES: Record<NonNullable<FormulaProps['variant']>, string> = {
  primary: 'text-[19px] sm:text-[21px] font-normal leading-snug',
  secondary: 'text-[16px] sm:text-[18px] font-normal leading-snug',
  inline: 'text-[1.02em] font-normal leading-normal',
};

/**
 * Componente único reutilizable para renderizar fórmulas matemáticas con KaTeX local.
 * - Peso normal (sin negrita), respetando el color del contenedor (por defecto azul #006599 en bloques).
 * - Scroll horizontal interno cuando la fórmula excede el ancho disponible en móvil.
 * - Manejo discreto de errores si una expresión LaTeX es inválida.
 */
export const Formula: React.FC<FormulaProps> = ({
  tex,
  variant = 'primary',
  displayMode = false,
  className = '',
}) => {
  const rendered = useMemo(() => {
    try {
      const html = katex.renderToString(tex, {
        displayMode,
        throwOnError: true,
        strict: 'ignore',
        output: 'htmlAndMathml',
      });
      return { html, error: false };
    } catch {
      return { html: '', error: true };
    }
  }, [tex, displayMode]);

  if (rendered.error) {
    return (
      <span
        className="inline-block rounded-md bg-amber-50 border border-amber-200 px-2 py-0.5 text-xs font-sans font-normal text-amber-800"
        title="No se pudo renderizar esta expresión matemática"
      >
        Fórmula no válida
      </span>
    );
  }

  if (variant === 'inline') {
    const isLongInline = tex.length > 44;
    return (
      <span
        className={`${
          isLongInline
            ? 'inline-block max-w-full overflow-x-auto overflow-y-hidden align-middle py-0.5'
            : 'inline align-baseline'
        } whitespace-nowrap ${VARIANT_CLASSES.inline} ${className}`}
        dangerouslySetInnerHTML={{ __html: rendered.html }}
      />
    );
  }

  const isWideTex = tex.length > 36;
  const sizeClass =
    variant === 'primary' && isWideTex
      ? 'text-[16px] sm:text-[19px] font-normal leading-snug'
      : variant === 'secondary' && isWideTex
        ? 'text-[15px] sm:text-[17px] font-normal leading-snug'
        : VARIANT_CLASSES[variant];

  return (
    <div
      className={`max-w-full overflow-x-auto overflow-y-hidden py-1 ${sizeClass} ${className}`}
    >
      <span
        className="inline-block whitespace-nowrap pr-1.5"
        dangerouslySetInnerHTML={{ __html: rendered.html }}
      />
    </div>
  );
};

/**
 * Indica si una tarjeta de fórmulas contiene expresiones anchas que convienen
 * mostrarse en formato horizontal (ancho completo en escritorio) para evitar scrollbars.
 */
export function isWideFormulaItem(texList?: string[]): boolean {
  if (!texList || texList.length === 0) return false;
  return texList.some((tex) => tex.length > 30);
}

/**
 * Renderiza la lista de fórmulas de una tarjeta:
 * - Primera fórmula en tamaño principal (19px móvil / 21px escritorio).
 * - Fórmulas equivalentes debajo en tamaño secundario (16px móvil / 18px escritorio),
 *   separadas únicamente por la línea divisoria superior (sin cuadros internos ni "|").
 */
export const FormulaList: React.FC<{
  formulas: string[];
  colorClassName?: string;
}> = ({ formulas, colorClassName = 'text-[#006599]' }) => {
  if (!formulas.length) return null;
  const [primary, ...equivalents] = formulas;

  return (
    <div className={`space-y-2 ${colorClassName}`}>
      <Formula tex={primary} variant="primary" />
      {equivalents.length > 0 && (
        <div className="flex flex-col pt-1 border-t border-slate-200/70 divide-y divide-slate-200/70">
          {equivalents.map((tex, idx) => (
            <div key={`${idx}-${tex}`} className="min-w-0 py-1.5 first:pt-2 last:pb-0">
              <Formula tex={tex} variant="secondary" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* Prioridad 2: conversor conservador para pasos/pistas con fórmula separada  */
/* -------------------------------------------------------------------------- */

const PURE_EQUATION_ALLOWED =
  /^[0-9A-Za-z_.,\s()=+\-−·×/÷²³∑√⇒Ω<>]+$/;

const SPANISH_WORD_PATTERN =
  /\b(?:en|de|la|el|los|las|por|para|con|sin|que|se|al|del|es|son|un|una|si|no|como|donde|cuando|entre|hasta|sobre|cada|igual|menos|menor|mayor|ambos|todos|todas|resto|pasa|entra|entran|salen|sale|malla|nodo|fuente|corriente|voltaje|potencia|resistencia|ohmios|amperios|voltios|vatios|verificación|sentido|horario|porque)\b/i;

function stripOuterParens(expr: string): string {
  const t = expr.trim();
  if (!t.startsWith('(') || !t.endsWith(')')) return t;
  let depth = 0;
  for (let i = 0; i < t.length; i++) {
    if (t[i] === '(') depth++;
    else if (t[i] === ')') depth--;
    if (depth === 0 && i < t.length - 1) return t;
  }
  return t.slice(1, -1).trim();
}

function findLeftOperand(str: string, slashIdx: number): { start: number; raw: string } | null {
  let end = slashIdx - 1;
  while (end >= 0 && str[end] === ' ') end--;
  if (end < 0) return null;

  if (str[end] === ')') {
    let depth = 0;
    for (let i = end; i >= 0; i--) {
      if (str[i] === ')') depth++;
      else if (str[i] === '(') {
        depth--;
        if (depth === 0) return { start: i, raw: str.slice(i, end + 1) };
      }
    }
    return null;
  }

  let i = end;
  let seenSpace = false;
  while (i >= 0) {
    const ch = str[i];
    if (ch === ' ') {
      if (seenSpace) break;
      const rightPart = str.slice(i + 1, end + 1);
      if (/^(?:kΩ|MΩ|mA|mV|mW|Ω|V|A|W)$/.test(rightPart)) {
        seenSpace = true;
        i--;
        continue;
      }
      break;
    }
    if (/[\s(=+\-−·×,;|⇒√]/.test(ch)) break;
    i--;
  }
  const start = i + 1;
  const raw = str.slice(start, end + 1);
  return raw ? { start, raw } : null;
}

function findRightOperand(str: string, slashIdx: number): { end: number; raw: string } | null {
  let start = slashIdx + 1;
  while (start < str.length && str[start] === ' ') start++;
  if (start >= str.length) return null;

  if (str[start] === '(') {
    let depth = 0;
    for (let i = start; i < str.length; i++) {
      if (str[i] === '(') depth++;
      else if (str[i] === ')') {
        depth--;
        if (depth === 0) return { end: i + 1, raw: str.slice(start, i + 1) };
      }
    }
    return null;
  }

  let i = start;
  while (i < str.length) {
    const ch = str[i];
    if (ch === '.' && (i + 1 >= str.length || !/[0-9]/.test(str[i + 1]))) break;
    if (ch !== '.' && /[\s)=+\-−·×,;:|⇒<>]/.test(ch)) break;
    i++;
  }
  let end = i;

  const baseToken = str.slice(start, end);
  if (/^[0-9][0-9.,]*$/.test(baseToken)) {
    const unitMatch = str
      .slice(end)
      .match(/^\s+(kΩ|MΩ|mA|mV|mW|Ω|V|A|W)(?=[\s)=+\-−·×,.;:|⇒<>]|$)/);
    if (unitMatch) end += unitMatch[0].length;
  }

  const raw = str.slice(start, end);
  return raw ? { end, raw } : null;
}

function convertSlashesToFrac(expr: string, depth = 0): string {
  if (!expr.includes('/') || depth > 2) return expr;

  let result = expr;
  let searchFrom = 0;
  let safety = 0;

  while (searchFrom < result.length && safety < 12) {
    safety++;
    const slashIdx = result.indexOf('/', searchFrom);
    if (slashIdx === -1) break;

    const left = findLeftOperand(result, slashIdx);
    const right = findRightOperand(result, slashIdx);
    if (!left || !right) {
      searchFrom = slashIdx + 1;
      continue;
    }

    const num = convertSlashesToFrac(stripOuterParens(left.raw), depth + 1);
    const den = convertSlashesToFrac(stripOuterParens(right.raw), depth + 1);
    const replacement = `\\frac{${num}}{${den}}`;

    result = result.slice(0, left.start) + replacement + result.slice(right.end);
    searchFrom = left.start + replacement.length;
  }

  return result;
}

/**
 * Convierte una ecuación pura (sin prosa española) a LaTeX seguro para KaTeX.
 * Devuelve null si la cadena no es una ecuación limpia o contiene palabras en español.
 */
export function tryConvertPureEquationToTex(rawEquation: string): string | null {
  const cleaned = rawEquation.trim().replace(/\.$/, '').trim();
  if (!cleaned || !cleaned.includes('=')) return null;
  if (!PURE_EQUATION_ALLOWED.test(cleaned)) return null;
  if (SPANISH_WORD_PATTERN.test(cleaned)) return null;

  let tex = cleaned;

  // Si hay conectores "y" / "e" entre ecuaciones (ej. "VT = 18 V y R = 6 Ω"),
  // convertirlos a texto recto con espacio generoso para que nunca se peguen a las variables.
  tex = tex
    .replace(/\s+y\s+/g, ' \\;\\text{y}\\; ')
    .replace(/\s+e\s+/g, ' \\;\\text{e}\\; ');

  // Rechazar cualquier otra palabra en minúsculas de 2+ letras que no sea unidad/subíndice conocido
  const residualText = tex
    .replace(/\\text\{[^}]*\}/g, '')
    .replace(/\\(?:frac|dfrac|sqrt|Rightarrow|sum|cdot|times|Omega)\b/g, '');
  const strayWords = residualText.match(/\b[a-z]{2,}\b/g);
  const allowedLower = new Set(['eq', 'in', 'out', 'ext', 'mA', 'mV', 'mW']);
  if (strayWords && strayWords.some((w) => !allowedLower.has(w))) {
    return null;
  }

  // Convertir raíces cuadradas √(...) a \sqrt{...}
  tex = tex.replace(/√\(([^()]+)\)/g, (_, inner: string) => `\\sqrt{${inner}}`);

  // Convertir divisiones / y ÷ a \frac{}{}
  tex = tex.replace(/\s*÷\s*/g, ' / ');
  tex = convertSlashesToFrac(tex);

  // Operadores y símbolos matemáticos
  tex = tex
    .replace(/⇒/g, '\\Rightarrow ')
    .replace(/∑/g, '\\sum ')
    .replace(/·/g, '\\cdot ')
    .replace(/×/g, '\\times ')
    .replace(/−/g, '-')
    .replace(/²/g, '^2')
    .replace(/³/g, '^3');

  // Subíndices explícitos con guion bajo: I_in, I_out
  tex = tex.replace(/\b([RVIP])_([a-zA-Z0-9]+)\b/g, '$1_{\\text{$2}}');

  // Variables eléctricas con subíndice
  tex = tex.replace(
    /\b(R|V|I|P)(eq|T|A|B|C|n|x|23|s1|s2|s|S|L|R1|R2|R3|S1|S2|ext|[1-4])\b/g,
    '$1_{$2}'
  );

  // Unidades pegadas a números con espacio limpio
  tex = tex
    .replace(/([0-9])\s*kΩ/g, '$1\\,\\text{k}\\Omega')
    .replace(/([0-9])\s*MΩ/g, '$1\\,\\text{M}\\Omega')
    .replace(/([0-9])\s*mA/g, '$1\\,\\text{mA}')
    .replace(/([0-9])\s*mV/g, '$1\\,\\text{mV}')
    .replace(/([0-9])\s*mW/g, '$1\\,\\text{mW}')
    .replace(/([0-9])\s*Ω/g, '$1\\,\\Omega')
    .replace(/([0-9])\s*([VAW])\b/g, '$1\\,\\text{$2}')
    .replace(/Ω/g, '\\Omega');

  // Verificar que KaTeX la acepte sin errores antes de devolverla
  try {
    katex.renderToString(tex, { throwOnError: true, strict: 'ignore' });
    return tex;
  } catch {
    return null;
  }
}

const INLINE_EQ_CHUNK =
  /(?:(?:[−\-]\s*)?(?:∑\s*)?(?:\([^()]{1,42}\)|√\([^()]+\)|(?:Req|RT|RA|RB|RC|Rn|Rx|R23|R1|R2|R3|R4|Vs1|Vs2|Vs|VS|VT|Vx|VA|Vext|V1|V2|V3|V4|IT|IS|Is|IL|IR1|IR2|IR3|I1|I2|I3|I4|PT|PR1|PR2|PR3|PS1|PS2|I_in|I_out|[VRIPn])(?:[²³])?|[0-9][0-9.,]*(?:\s*(?:kΩ|MΩ|mA|mV|mW|Ω|V|A|W))?)(?:\s*(?:[+\-−·×/÷]|⇒)\s*(?:∑\s*)?(?:\([^()]{1,42}\)|√\([^()]+\)|(?:Req|RT|RA|RB|RC|Rn|Rx|R23|R1|R2|R3|R4|Vs1|Vs2|Vs|VS|VT|Vx|VA|Vext|V1|V2|V3|V4|IT|IS|Is|IL|IR1|IR2|IR3|I1|I2|I3|I4|PT|PR1|PR2|PR3|PS1|PS2|I_in|I_out|[VRIPn])(?:[²³])?|[0-9][0-9.,]*(?:\s*(?:kΩ|MΩ|mA|mV|mW|Ω|V|A|W))?))*)(?:\s*=\s*(?:(?:[−\-]\s*)?(?:∑\s*)?(?:\([^()]{1,42}\)|√\([^()]+\)|(?:Req|RT|RA|RB|RC|Rn|Rx|R23|R1|R2|R3|R4|Vs1|Vs2|Vs|VS|VT|Vx|VA|Vext|V1|V2|V3|V4|IT|IS|Is|IL|IR1|IR2|IR3|I1|I2|I3|I4|PT|PR1|PR2|PR3|PS1|PS2|I_in|I_out|[VRIPn])(?:[²³])?|[0-9][0-9.,]*(?:\s*(?:kΩ|MΩ|mA|mV|mW|Ω|V|A|W))?)(?:\s*(?:[+\-−·×/÷]|⇒)\s*(?:∑\s*)?(?:\([^()]{1,42}\)|√\([^()]+\)|(?:Req|RT|RA|RB|RC|Rn|Rx|R23|R1|R2|R3|R4|Vs1|Vs2|Vs|VS|VT|Vx|VA|Vext|V1|V2|V3|V4|IT|IS|Is|IL|IR1|IR2|IR3|I1|I2|I3|I4|PT|PR1|PR2|PR3|PS1|PS2|I_in|I_out|[VRIPn])(?:[²³])?|[0-9][0-9.,]*(?:\s*(?:kΩ|MΩ|mA|mV|mW|Ω|V|A|W))?))*))+/g;

const SUBSCRIPT_VAR_REGEX =
  /(\(\s*n\s*[−\-]\s*1\s*\)|\(\s*k\s*,\s*m\s*,\s*M\s*\)|\[\s*(?:kΩ|MΩ|mA|mV|mW|Ω|V|A|W)\s*\]|(?:kΩ|MΩ|mA|mV|mW|Ω|V|A|W)\s*(?:→|↔)\s*(?:kΩ|MΩ|mA|mV|mW|Ω|V|A|W)|[0-9][0-9.,]*\s*(?:kΩ|MΩ|mA|mV|mW|Ω|V|A|W)(?:\s*[+−\-]\s*(?:[0-9][0-9.,]*\s*(?:kΩ|MΩ|mA|mV|mW|Ω|V|A|W)|(?:Req|RT|RA|RB|RC|Rn|Rx|R23|R1|R2|R3|R4|Vs1|Vs2|Vs|VS|VT|Vx|VA|Vext|V1|V2|V3|V4|IT|IS|Is|IL|IR1|IR2|IR3|I1|I2|I3|I4|PT|PR1|PR2|PR3|PS1|PS2|I_in|I_out|[VIRP])))*|\+I\b|\b(?:R|V|I|P)_(?:[a-zA-Z0-9]+)\b|\b(?:Req|RT|RA|RB|RC|Rn|Rx|R23|R1|R2|R3|R4|Vs1|Vs2|Vs|VS|VT|Vx|VA|Vext|V1|V2|V3|V4|IT|IS|Is|IL|IR1|IR2|IR3|I1|I2|I3|I4|PT|PR1|PR2|PR3|PS1|PS2)\b|\b(?:kΩ|MΩ|mA|mV|mW)\b|Ω|\b[VIRPAWM]\b)/g;

function formatUnitTex(unit: string): string {
  switch (unit) {
    case 'kΩ':
      return '\\text{k}\\Omega';
    case 'MΩ':
      return '\\text{M}\\Omega';
    case 'Ω':
      return '\\Omega';
    default:
      return `\\text{${unit}}`;
  }
}

function shouldSkipStandaloneToken(fullText: string, matchStart: number, token: string): boolean {
  const before = fullText.slice(0, matchStart);
  const after = fullText.slice(matchStart + token.length);

  // Nunca convertir "A" en "Opción A", "Nodo A", "A un nodo", etc.
  if (token === 'A') {
    const isUnitContext =
      /(?:a|en|de|\(|,|o)\s+$/.test(before) &&
      !/^[\s]*un\b/i.test(after) &&
      !/(?:Opción|Nodo|Nivel|Unidad)\s+$/.test(before) &&
      !/^\s*(?:continuación|partir|través|medida|un|una|la|el|los|las|su|tu)\b/i.test(after);
    return !isUnitContext;
  }

  // Solo convertir "W" o "M" en contexto de unidad o prefijo
  if (token === 'W') {
    return !/(?:a|en|de|\(|,|o)\s+$/.test(before);
  }
  if (token === 'M') {
    return !/(?:Mega\s*\(|prefijo\s+|,\s*)$/.test(before);
  }

  // Evitar "Opción V", "Nodo V", etc.
  if (/^[VIRP]$/.test(token)) {
    if (/(?:Opción|Nodo|Nivel|Unidad)\s+$/.test(before)) return true;
  }

  return false;
}

function convertInlineFragmentToTex(part: string): string | null {
  // (n - 1)
  if (/^\(\s*n\s*[−\-]\s*1\s*\)$/.test(part)) {
    return '(n - 1)';
  }
  // (k, m, M)
  if (/^\(\s*k\s*,\s*m\s*,\s*M\s*\)$/.test(part)) {
    return '(\\text{k},\\,\\text{m},\\,\\text{M})';
  }
  // [V], [A], [Ω], [W]
  const bracketUnit = part.match(/^\[\s*(kΩ|MΩ|mA|mV|mW|Ω|V|A|W)\s*\]$/);
  if (bracketUnit) {
    return `[${formatUnitTex(bracketUnit[1])}]`;
  }
  // mV → V, mW → W, etc.
  const arrowConv = part.match(
    /^(kΩ|MΩ|mA|mV|mW|Ω|V|A|W)\s*(→|↔)\s*(kΩ|MΩ|mA|mV|mW|Ω|V|A|W)$/
  );
  if (arrowConv) {
    const arrow = arrowConv[2] === '↔' ? '\\leftrightarrow' : '\\to';
    return `${formatUnitTex(arrowConv[1])} ${arrow} ${formatUnitTex(arrowConv[3])}`;
  }
  // Números con unidad y sumas/restas simples (ej. "7 A + 4 A", "6 A + I4", "0 V", "300 mA")
  if (/^[0-9]/.test(part)) {
    return part
      .replace(/−/g, '-')
      .replace(/\b([RVIP])_([a-zA-Z0-9]+)\b/g, '$1_{\\text{$2}}')
      .replace(
        /\b(R|V|I|P)(eq|T|A|B|C|n|x|23|s1|s2|s|S|L|R1|R2|R3|S1|S2|ext|[1-4])\b/g,
        '$1_{$2}'
      )
      .replace(/([0-9])\s*(kΩ|MΩ|mA|mV|mW|Ω|V|A|W)\b/g, (_, d: string, u: string) => `${d}\\,${formatUnitTex(u)}`)
      .replace(/([0-9])\s*Ω/g, '$1\\,\\Omega');
  }
  // Unidades prefijadas o Ω suelto
  if (/^(?:kΩ|MΩ|mA|mV|mW|Ω)$/.test(part)) {
    return formatUnitTex(part);
  }
  if (part === '+I') return '+I';
  if (/^[AWM]$/.test(part)) return `\\text{${part}}`;
  if (/^[VIRP]$/.test(part)) return part;

  const underscoreMatch = part.match(/^([RVIP])_([a-zA-Z0-9]+)$/);
  if (underscoreMatch) {
    return `${underscoreMatch[1]}_{\\text{${underscoreMatch[2]}}}`;
  }

  const varMatch = part.match(
    /^(R|V|I|P)(eq|T|A|B|C|n|x|23|s1|s2|s|S|L|R1|R2|R3|S1|S2|ext|[1-4])$/
  );
  if (varMatch) {
    return `${varMatch[1]}_{${varMatch[2]}}`;
  }

  return null;
}

type InlinePiece =
  | { kind: 'text'; value: string }
  | { kind: 'tex'; value: string };

function tokenizeProsePieces(text: string): InlinePiece[] {
  const pieces: InlinePiece[] = [];
  let lastIdx = 0;

  SUBSCRIPT_VAR_REGEX.lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = SUBSCRIPT_VAR_REGEX.exec(text)) !== null) {
    const part = match[0];
    const start = match.index;
    const end = start + part.length;

    if (shouldSkipStandaloneToken(text, start, part)) continue;

    const tex = convertInlineFragmentToTex(part);
    if (!tex) continue;

    if (start > lastIdx) {
      pieces.push({ kind: 'text', value: text.slice(lastIdx, start) });
    }
    pieces.push({ kind: 'tex', value: tex });
    lastIdx = end;
  }

  if (lastIdx < text.length) {
    pieces.push({ kind: 'text', value: text.slice(lastIdx) });
  }

  return pieces;
}

/**
 * Envuelve cada fórmula junto con sus paréntesis o signos de puntuación pegados
 * (ej. "(I)", "R = 6 Ω.", "kΩ,") en un span nowrap para evitar que un "." o ")"
 * salte solo a la siguiente línea.
 */
function renderPiecesWithGluedPunctuation(
  pieces: InlinePiece[],
  formulaClassName = ''
): React.ReactNode[] {
  const normalized = pieces.map((p) => ({ ...p }));
  const nodes: React.ReactNode[] = [];

  for (let i = 0; i < normalized.length; i++) {
    const cur = normalized[i];
    if (cur.kind === 'text') {
      if (cur.value) {
        nodes.push(<React.Fragment key={`txt-${i}`}>{cur.value}</React.Fragment>);
      }
      continue;
    }

    // Si el texto anterior termina en "(" o "[" pegado sin espacio, absorberlo en el grupo nowrap
    let leading = '';
    const prev = nodes.length > 0 ? normalized[i - 1] : undefined;
    if (prev && prev.kind === 'text' && /[([]$/.test(prev.value)) {
      leading = prev.value.slice(-1);
      prev.value = prev.value.slice(0, -1);
      nodes[nodes.length - 1] = prev.value ? (
        <React.Fragment key={`txt-${i - 1}`}>{prev.value}</React.Fragment>
      ) : null;
    }

    // Si el texto siguiente empieza con puntuación pegada sin espacio (.,;:)?!]), absorberla
    let trailing = '';
    const next = normalized[i + 1];
    if (next && next.kind === 'text') {
      const m = next.value.match(/^[)\].,;:?!]+/);
      if (m) {
        trailing = m[0];
        next.value = next.value.slice(trailing.length);
      }
    }

    if (leading || trailing) {
      nodes.push(
        <span key={`grp-${i}`} className="whitespace-nowrap">
          {leading}
          <Formula tex={cur.value} variant="inline" className={formulaClassName} />
          {trailing}
        </span>
      );
    } else {
      nodes.push(
        <Formula
          key={`eq-${i}`}
          tex={cur.value}
          variant="inline"
          className={formulaClassName}
        />
      );
    }
  }

  return nodes;
}

/**
 * Renderizador unificado para pasos de solución, pistas y texto con notación eléctrica:
 * - Ecuaciones completas (con "="), variables, magnitudes y unidades de medida en KaTeX.
 * - Puntuación adyacente (".", ",", ")") agrupada con nowrap para evitar saltos huérfanos.
 */
export const SafeMathLine: React.FC<{
  text: string;
  formulaClassName?: string;
}> = ({ text, formulaClassName = '' }) => {
  const pieces: InlinePiece[] = [];
  let lastIndex = 0;

  INLINE_EQ_CHUNK.lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = INLINE_EQ_CHUNK.exec(text)) !== null) {
    const raw = match[0];
    const start = match.index;
    const end = start + raw.length;

    const prevChar = start > 0 ? text[start - 1] : ' ';
    const nextChar = end < text.length ? text[end] : ' ';
    if (/[A-Za-zÁÉÍÓÚáéíóúñÑ]/.test(prevChar) || /[A-Za-zÁÉÍÓÚáéíóúñÑ]/.test(nextChar)) {
      continue;
    }

    const tex = tryConvertPureEquationToTex(raw);
    if (!tex) continue;

    if (start > lastIndex) {
      pieces.push(...tokenizeProsePieces(text.slice(lastIndex, start)));
    }
    pieces.push({ kind: 'tex', value: tex });
    lastIndex = end;
  }

  if (lastIndex < text.length) {
    pieces.push(...tokenizeProsePieces(text.slice(lastIndex)));
  }

  return <span>{renderPiecesWithGluedPunctuation(pieces, formulaClassName)}</span>;
};
