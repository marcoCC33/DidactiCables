import katex from 'katex';

export type InlinePiece =
  | { kind: 'text'; value: string }
  | { kind: 'tex'; value: string };

const PURE_EQUATION_ALLOWED =
  /^[0-9A-Za-z_.,\s()=+\-−·×/÷²³∑√⇒Ωµμ<>]+$/;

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

export function tryConvertPureEquationToTex(rawEquation: string): string | null {
  const cleaned = rawEquation.trim().replace(/\.$/, '').trim();
  if (!cleaned || !cleaned.includes('=')) return null;
  if (!PURE_EQUATION_ALLOWED.test(cleaned)) return null;
  if (SPANISH_WORD_PATTERN.test(cleaned)) return null;

  let tex = cleaned;

  tex = tex
    .replace(/\s+y\s+/g, ' \\;\\text{y}\\; ')
    .replace(/\s+e\s+/g, ' \\;\\text{e}\\; ');

  const residualText = tex
    .replace(/\\text\{[^}]*\}/g, '')
    .replace(/\\(?:frac|dfrac|sqrt|Rightarrow|sum|cdot|times|Omega)\b/g, '');
  const strayWords = residualText.match(/\b[a-z]{2,}\b/g);
  const allowedLower = new Set(['eq', 'in', 'out', 'ext', 'mA', 'mV', 'mW']);
  if (strayWords && strayWords.some((w) => !allowedLower.has(w))) {
    return null;
  }

  tex = tex.replace(/\s*÷\s*/g, ' / ');
  tex = tex.replace(
    /√\(([^()]+)\)/g,
    (_, inner: string) => `\\sqrt{${convertSlashesToFrac(inner)}}`
  );
  tex = convertSlashesToFrac(tex);

  tex = tex
    .replace(/⇒/g, '\\Rightarrow ')
    .replace(/∑/g, '\\sum ')
    .replace(/·/g, '\\cdot ')
    .replace(/×/g, '\\times ')
    .replace(/−/g, '-')
    .replace(/²/g, '^2')
    .replace(/³/g, '^3');

  tex = tex.replace(/\b([RVIP])_([a-zA-Z0-9]+)\b/g, '$1_{\\text{$2}}');

  tex = tex.replace(
    /\b(R|V|I|P)(eq|T|A|B|C|n|x|23|s1|s2|s|S|L|R1|R2|R3|S1|S2|ext|[1-4])\b/g,
    '$1_{$2}'
  );

  tex = tex
    .replace(/([0-9])\s*kΩ/g, '$1\\,\\text{k}\\Omega')
    .replace(/([0-9])\s*MΩ/g, '$1\\,\\text{M}\\Omega')
    .replace(/([0-9])\s*[µμ]Ω/g, '$1\\,\\mu\\Omega')
    .replace(/([0-9])\s*[µμ]A/g, '$1\\,\\mu\\text{A}')
    .replace(/([0-9])\s*[µμ]V/g, '$1\\,\\mu\\text{V}')
    .replace(/([0-9])\s*[µμ]W/g, '$1\\,\\mu\\text{W}')
    .replace(/([0-9])\s*mA/g, '$1\\,\\text{mA}')
    .replace(/([0-9])\s*mV/g, '$1\\,\\text{mV}')
    .replace(/([0-9])\s*mW/g, '$1\\,\\text{mW}')
    .replace(/([0-9])\s*Ω/g, '$1\\,\\Omega')
    .replace(/([0-9])\s*([VAW])\b/g, '$1\\,\\text{$2}')
    .replace(/Ω/g, '\\Omega')
    .replace(/[µμ]/g, '\\mu');

  try {
    katex.renderToString(tex, { throwOnError: true, strict: 'ignore' });
    return tex;
  } catch {
    return null;
  }
}

const VAR_NAMES = [
  'Req', 'RT', 'RA', 'RB', 'RC', 'Rn', 'Rx', 'R23', 'R1', 'R2', 'R3', 'R4',
  'Vs1', 'Vs2', 'Vs', 'VS', 'VT', 'Vx', 'VA', 'Vext', 'V1', 'V2', 'V3', 'V4',
  'IT', 'IS', 'Is', 'IL', 'IR1', 'IR2', 'IR3', 'I1', 'I2', 'I3', 'I4',
  'PT', 'PR1', 'PR2', 'PR3', 'PS1', 'PS2', 'I_in', 'I_out',
].join('|');

const UNIT_PATTERN = 'kΩ|MΩ|[µμ]Ω|[µμ]A|[µμ]V|[µμ]W|mA|mV|mW|Ω|V|A|W';

const EQ_ATOM = `(?:\\([^()]{1,42}\\)|√\\([^()]+\\)|(?:${VAR_NAMES}|[VRIPn])(?:[²³])?|[0-9][0-9.,]*(?:\\s*(?:${UNIT_PATTERN}))?)`;
const EQ_TERM = `(?:[−\\-]\\s*)?(?:∑\\s*)?${EQ_ATOM}`;
const EQ_EXPR = `${EQ_TERM}(?:\\s*(?:[+\\-−·×/÷]|⇒)\\s*${EQ_TERM})*`;

const INLINE_EQ_CHUNK = new RegExp(`${EQ_EXPR}(?:\\s*=\\s*${EQ_EXPR})+`, 'g');

const SUBSCRIPT_VAR_REGEX = new RegExp(
  [
    '\\(\\s*n\\s*[−\\-]\\s*1\\s*\\)',
    '\\(\\s*k\\s*,\\s*m\\s*,\\s*M\\s*\\)',
    `\\[\\s*(?:${UNIT_PATTERN})\\s*\\]`,
    `(?:${UNIT_PATTERN})\\s*(?:→|↔)\\s*(?:${UNIT_PATTERN})`,
    `[0-9][0-9.,]*\\s*(?:${UNIT_PATTERN})(?:\\s*[+−\\-]\\s*(?:[0-9][0-9.,]*\\s*(?:${UNIT_PATTERN})|(?:${VAR_NAMES}|[VIRP])))*`,
    '\\+I\\b',
    '\\b(?:R|V|I|P)_(?:[a-zA-Z0-9]+)\\b',
    `\\b(?:${VAR_NAMES.replace('|I_in|I_out', '')})\\b`,
    '\\b(?:kΩ|MΩ|mA|mV|mW)\\b',
    '[µμ](?:Ω|A|V|W)',
    'Ω',
    '\\b[VIRPAWM]\\b',
  ].join('|'),
  'g'
);

function formatUnitTex(unit: string): string {
  switch (unit) {
    case 'kΩ':
      return '\\text{k}\\Omega';
    case 'MΩ':
      return '\\text{M}\\Omega';
    case 'µΩ':
    case 'μΩ':
      return '\\mu\\Omega';
    case 'µA':
    case 'μA':
      return '\\mu\\text{A}';
    case 'µV':
    case 'μV':
      return '\\mu\\text{V}';
    case 'µW':
    case 'μW':
      return '\\mu\\text{W}';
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
  if (/^\(\s*n\s*[−-]\s*1\s*\)$/.test(part)) {
    return '(n - 1)';
  }
  if (/^\(\s*k\s*,\s*m\s*,\s*M\s*\)$/.test(part)) {
    return '(\\text{k},\\,\\text{m},\\,\\text{M})';
  }
  const bracketUnit = part.match(/^\[\s*(kΩ|MΩ|mA|mV|mW|Ω|V|A|W)\s*\]$/);
  if (bracketUnit) {
    return `[${formatUnitTex(bracketUnit[1])}]`;
  }
  const arrowConv = part.match(
    /^(kΩ|MΩ|mA|mV|mW|Ω|V|A|W)\s*(→|↔)\s*(kΩ|MΩ|mA|mV|mW|Ω|V|A|W)$/
  );
  if (arrowConv) {
    const arrow = arrowConv[2] === '↔' ? '\\leftrightarrow' : '\\to';
    return `${formatUnitTex(arrowConv[1])} ${arrow} ${formatUnitTex(arrowConv[3])}`;
  }
  if (/^[0-9]/.test(part)) {
    return part
      .replace(/−/g, '-')
      .replace(/\b([RVIP])_([a-zA-Z0-9]+)\b/g, '$1_{\\text{$2}}')
      .replace(
        /\b(R|V|I|P)(eq|T|A|B|C|n|x|23|s1|s2|s|S|L|R1|R2|R3|S1|S2|ext|[1-4])\b/g,
        '$1_{$2}'
      )
      .replace(
        /([0-9])\s*(kΩ|MΩ|[µμ]Ω|[µμ]A|[µμ]V|[µμ]W|mA|mV|mW|Ω|V|A|W)/g,
        (_, d: string, u: string) => `${d}\\,${formatUnitTex(u)}`
      )
      .replace(/([0-9])\s*Ω/g, '$1\\,\\Omega');
  }
  if (/^(?:kΩ|MΩ|[µμ]Ω|[µμ]A|[µμ]V|[µμ]W|mA|mV|mW|Ω)$/.test(part)) {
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

export function parseMathLine(text: string): InlinePiece[] {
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

  return pieces;
}
