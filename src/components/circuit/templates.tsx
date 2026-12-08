import React from 'react';
import {
  ArrowHead,
  CIRCUIT_COLORS,
  CurrentSourceV,
  GroundSymbol,
  Label,
  ResistorH,
  ResistorV,
  VoltageSourceV,
} from './CircuitSymbols';

const { wire: WIRE, blue: BLUE, emerald: EMERALD, amber: AMBER, subtle: SUBTLE, ink: INK } =
  CIRCUIT_COLORS;

export interface StackedSourceLabelProps {
  x: number;
  y: number;
  anchor: 'start' | 'end' | 'middle';
  text: string;
  defaultName?: string;
  color?: string;
}

export const StackedSourceLabel: React.FC<StackedSourceLabelProps> = ({
  x,
  y,
  anchor,
  text,
  defaultName,
  color = INK,
}) => {
  const eqIndex = text.indexOf('=');
  if (eqIndex !== -1) {
    const name = text.slice(0, eqIndex).trim();
    const value = text.slice(eqIndex + 1).trim();
    return (
      <g>
        <Label x={x} y={y - 7} anchor={anchor} text={name} color={SUBTLE} size={11.5} />
        <Label x={x} y={y + 9} anchor={anchor} text={value} color={color} size={13} />
      </g>
    );
  }
  if (defaultName && text !== defaultName) {
    return (
      <g>
        <Label x={x} y={y - 7} anchor={anchor} text={defaultName} color={SUBTLE} size={11.5} />
        <Label x={x} y={y + 9} anchor={anchor} text={text} color={color} size={13} />
      </g>
    );
  }
  return <Label x={x} y={y} anchor={anchor} text={text} color={color} />;
};

export interface SimpleLoopProps {
  voltageLabel: string;
  resistorLabel: string;
  currentLabel?: string;
  topNote?: string;
  highlightPart?: 'source' | 'resistor' | 'current';
}

export const SimpleLoopSvg: React.FC<SimpleLoopProps> = ({
  voltageLabel,
  resistorLabel,
  currentLabel,
  topNote,
  highlightPart,
}) => (
  <g>
    <path
      d="M 110 100 L 110 56 L 330 56 L 330 92 M 330 148 L 330 192 L 110 192 L 110 142"
      fill="none"
      stroke={WIRE}
      strokeWidth={2.4}
      strokeLinejoin="round"
    />
    <VoltageSourceV
      cx={110}
      cy={121}
      stroke={highlightPart === 'source' ? BLUE : WIRE}
      fill={highlightPart === 'source' ? '#EFF6FF' : '#FFFFFF'}
    />
    <ResistorV cx={330} cy={120} stroke={highlightPart === 'resistor' ? BLUE : WIRE} />
    <StackedSourceLabel
      x={80}
      y={125}
      anchor="end"
      text={voltageLabel}
      color={highlightPart === 'source' ? BLUE : INK}
    />
    <Label
      x={354}
      y={125}
      anchor="start"
      text={resistorLabel}
      color={highlightPart === 'resistor' ? BLUE : INK}
    />
    {currentLabel && (
      <g>
        <line
          x1={182}
          y1={56}
          x2={252}
          y2={56}
          stroke={highlightPart === 'current' ? BLUE : EMERALD}
          strokeWidth={3}
        />
        <ArrowHead
          x={252}
          y={56}
          dir="right"
          color={highlightPart === 'current' ? BLUE : EMERALD}
        />
        <Label
          x={220}
          y={42}
          text={currentLabel}
          color={highlightPart === 'current' ? BLUE : EMERALD}
        />
      </g>
    )}
    {topNote && <Label x={220} y={218} text={topNote} color={SUBTLE} size={12.5} weight={500} />}
  </g>
);

export interface Series3Props {
  voltageLabel: string;
  r1: string;
  r2: string;
  r3: string;
  currentLabel?: string;
  v1Label?: string;
  v2Label?: string;
  highlightResistor?: 'r1' | 'r2' | 'r3';
}

export const Series3Svg: React.FC<Series3Props> = ({
  voltageLabel,
  r1,
  r2,
  r3,
  currentLabel,
  v1Label,
  v2Label,
  highlightResistor,
}) => (
  <g>
    <path
      d="M 80 100 L 80 56 L 138 56 M 194 56 L 248 56 M 304 56 L 356 56 L 356 96 M 356 152 L 356 196 L 80 196 L 80 142"
      fill="none"
      stroke={WIRE}
      strokeWidth={2.4}
      strokeLinejoin="round"
    />
    <VoltageSourceV cx={80} cy={121} />
    <ResistorH cx={166} cy={56} stroke={highlightResistor === 'r1' ? BLUE : WIRE} />
    <ResistorH cx={276} cy={56} stroke={highlightResistor === 'r2' ? BLUE : WIRE} />
    <ResistorV cx={356} cy={124} stroke={highlightResistor === 'r3' ? BLUE : WIRE} />

    <StackedSourceLabel x={50} y={125} anchor="end" text={voltageLabel} />
    <Label
      x={166}
      y={36}
      text={`R1 = ${r1}`}
      color={highlightResistor ? (highlightResistor === 'r1' ? BLUE : INK) : BLUE}
      size={12.5}
    />
    <Label
      x={276}
      y={36}
      text={`R2 = ${r2}`}
      color={highlightResistor ? (highlightResistor === 'r2' ? BLUE : INK) : BLUE}
      size={12.5}
    />
    <Label
      x={374}
      y={128}
      anchor="start"
      text={`R3 = ${r3}`}
      color={highlightResistor ? (highlightResistor === 'r3' ? BLUE : INK) : BLUE}
      size={12.5}
    />

    {v1Label && (
      <g>
        <line x1={138} y1={56} x2={138} y2={86} stroke={BLUE} strokeWidth={1.6} strokeDasharray="3 3" />
        <line x1={194} y1={56} x2={194} y2={86} stroke={BLUE} strokeWidth={1.6} strokeDasharray="3 3" />
        <circle cx={138} cy={56} r={3} fill={BLUE} />
        <circle cx={194} cy={56} r={3} fill={BLUE} />
        <Label x={146} y={78} text="+" color={BLUE} size={12.5} />
        <Label x={186} y={78} text="−" color={BLUE} size={12.5} />
        <Label x={166} y={96} text={v1Label} color={BLUE} size={13} />
      </g>
    )}

    {v2Label && (
      <g>
        <line x1={248} y1={56} x2={248} y2={86} stroke={BLUE} strokeWidth={1.6} strokeDasharray="3 3" />
        <line x1={304} y1={56} x2={304} y2={86} stroke={BLUE} strokeWidth={1.6} strokeDasharray="3 3" />
        <circle cx={248} cy={56} r={3} fill={BLUE} />
        <circle cx={304} cy={56} r={3} fill={BLUE} />
        <Label x={256} y={78} text="+" color={BLUE} size={12.5} />
        <Label x={296} y={78} text="−" color={BLUE} size={12.5} />
        <Label x={276} y={96} text={v2Label} color={BLUE} size={13} />
      </g>
    )}

    {currentLabel && (
      <g>
        <ArrowHead x={115} y={56} dir="right" color={EMERALD} />
        <Label x={112} y={42} text={currentLabel} color={EMERALD} size={12.5} />
      </g>
    )}
  </g>
);

export interface Parallel2Props {
  voltageLabel: string;
  r1: string;
  r2: string;
  currentLabel?: string;
}

export const Parallel2Svg: React.FC<Parallel2Props> = ({
  voltageLabel,
  r1,
  r2,
  currentLabel,
}) => (
  <g>
    <path
      d="M 88 100 L 88 54 L 340 54 L 340 94 M 340 150 L 340 194 L 88 194 L 88 142"
      fill="none"
      stroke={WIRE}
      strokeWidth={2.4}
      strokeLinejoin="round"
    />
    <line x1={220} y1={54} x2={220} y2={94} stroke={WIRE} strokeWidth={2.4} />
    <line x1={220} y1={150} x2={220} y2={194} stroke={WIRE} strokeWidth={2.4} />
    <circle cx={220} cy={54} r={4} fill={WIRE} />
    <circle cx={220} cy={194} r={4} fill={WIRE} />

    <VoltageSourceV cx={88} cy={121} />
    <ResistorV cx={220} cy={122} stroke={BLUE} />
    <ResistorV cx={340} cy={122} stroke={BLUE} />

    <StackedSourceLabel x={58} y={125} anchor="end" text={voltageLabel} />
    <Label x={242} y={120} anchor="start" text="R1" color={SUBTLE} size={12} />
    <Label x={242} y={136} anchor="start" text={r1} color={BLUE} size={13} />
    <Label x={362} y={120} anchor="start" text="R2" color={SUBTLE} size={12} />
    <Label x={362} y={136} anchor="start" text={r2} color={BLUE} size={13} />

    {currentLabel && (
      <g>
        <ArrowHead x={156} y={54} dir="right" color={EMERALD} />
        <Label x={154} y={38} text={currentLabel} color={EMERALD} />
      </g>
    )}
  </g>
);

export interface SeriesParallelProps {
  voltageLabel: string;
  r1: string;
  r2: string;
  r3: string;
  currentLabel?: string;
  v1Label?: string;
  v2Label?: string;
  v3Label?: string;
}

export const SeriesParallelSvg: React.FC<SeriesParallelProps> = ({
  voltageLabel,
  r1,
  r2,
  r3,
  currentLabel,
  v1Label,
  v2Label,
  v3Label,
}) => (
  <g>
    <path
      d="M 76 100 L 76 54 L 140 54 M 196 54 L 352 54 L 352 96 M 352 152 L 352 194 L 76 194 L 76 142"
      fill="none"
      stroke={WIRE}
      strokeWidth={2.4}
      strokeLinejoin="round"
    />
    <line x1={246} y1={54} x2={246} y2={96} stroke={WIRE} strokeWidth={2.4} />
    <line x1={246} y1={152} x2={246} y2={194} stroke={WIRE} strokeWidth={2.4} />
    <circle cx={246} cy={54} r={4} fill={WIRE} />
    <circle cx={246} cy={194} r={4} fill={WIRE} />

    <VoltageSourceV cx={76} cy={121} />
    <ResistorH cx={168} cy={54} />
    <ResistorV cx={246} cy={124} stroke={BLUE} />
    <ResistorV cx={352} cy={124} stroke={BLUE} />

    <StackedSourceLabel x={48} y={125} anchor="end" text={voltageLabel} />
    <Label x={168} y={34} text={r1 ? `R1=${r1}` : 'R1'} size={12.5} />

    {v1Label && (
      <g>
        <Label x={142} y={74} text="+" color={SUBTLE} size={12} />
        <Label x={194} y={74} text="−" color={SUBTLE} size={12} />
        <Label x={168} y={78} text={v1Label} color={INK} size={12} />
      </g>
    )}

    {v2Label ? (
      <g>
        <Label x={230} y={98} text="+" color={BLUE} size={12} />
        <Label x={230} y={154} text="−" color={BLUE} size={12} />
        <Label x={262} y={118} anchor="start" text={`R2 = ${r2}`} color={SUBTLE} size={11.5} />
        <Label x={262} y={136} anchor="start" text={v2Label} color={BLUE} size={12.5} />
      </g>
    ) : r2 ? (
      <>
        <Label x={264} y={120} anchor="start" text="R2" color={SUBTLE} size={11.5} />
        <Label x={264} y={136} anchor="start" text={r2} color={BLUE} size={12.5} />
      </>
    ) : (
      <Label x={264} y={128} anchor="start" text="R2" color={BLUE} size={12.5} />
    )}

    {v3Label ? (
      <g>
        <Label x={336} y={98} text="+" color={BLUE} size={12} />
        <Label x={336} y={154} text="−" color={BLUE} size={12} />
        <Label x={368} y={118} anchor="start" text={`R3 = ${r3}`} color={SUBTLE} size={11.5} />
        <Label x={368} y={136} anchor="start" text={v3Label} color={BLUE} size={12.5} />
      </g>
    ) : r3 ? (
      <>
        <Label x={370} y={120} anchor="start" text="R3" color={SUBTLE} size={11.5} />
        <Label x={370} y={136} anchor="start" text={r3} color={BLUE} size={12.5} />
      </>
    ) : (
      <Label x={370} y={128} anchor="start" text="R3" color={BLUE} size={12.5} />
    )}

    {currentLabel && (
      <g>
        <ArrowHead x={106} y={54} dir="right" color={EMERALD} />
        <Label x={98} y={38} text={currentLabel} color={EMERALD} size={11.5} />
      </g>
    )}
  </g>
);

export interface CurrentDividerProps {
  it: string;
  r1: string;
  r2: string;
  i1Label?: string;
  i2Label?: string;
  highlightBranch?: 'r1' | 'r2';
}

export const CurrentDividerSvg: React.FC<CurrentDividerProps> = ({
  it,
  r1,
  r2,
  i1Label,
  i2Label,
  highlightBranch,
}) => (
  <g>
    <path
      d="M 92 100 L 92 52 L 344 52 L 344 96 M 344 152 L 344 196 L 92 196 L 92 142"
      fill="none"
      stroke={WIRE}
      strokeWidth={2.4}
      strokeLinejoin="round"
    />
    <line x1={226} y1={52} x2={226} y2={96} stroke={WIRE} strokeWidth={2.4} />
    <line x1={226} y1={152} x2={226} y2={196} stroke={WIRE} strokeWidth={2.4} />
    <circle cx={226} cy={52} r={4} fill={WIRE} />
    <circle cx={226} cy={196} r={4} fill={WIRE} />

    <CurrentSourceV cx={92} cy={121} direction="up" stroke={BLUE} />
    <ResistorV cx={226} cy={124} stroke={highlightBranch === 'r1' ? BLUE : WIRE} />
    <ResistorV cx={344} cy={124} stroke={highlightBranch === 'r2' ? BLUE : WIRE} />

    <ArrowHead x={156} y={52} dir="right" color={BLUE} />
    <Label x={156} y={36} text={`IT = ${it}`} color={BLUE} size={13} />

    <ArrowHead x={226} y={76} dir="down" color={highlightBranch === 'r1' ? EMERALD : SUBTLE} />
    <Label
      x={242}
      y={78}
      anchor="start"
      text={i1Label || 'I1'}
      color={highlightBranch === 'r1' ? EMERALD : SUBTLE}
      size={12.5}
    />
    <ArrowHead x={344} y={76} dir="down" color={highlightBranch === 'r2' ? EMERALD : SUBTLE} />
    <Label
      x={360}
      y={78}
      anchor="start"
      text={i2Label || 'I2'}
      color={highlightBranch === 'r2' ? EMERALD : SUBTLE}
      size={12.5}
    />

    <Label x={64} y={125} anchor="end" text={it} color={BLUE} />
    <Label x={246} y={128} anchor="start" text={`R1=${r1}`} size={12.5} />
    <Label x={364} y={128} anchor="start" text={`R2=${r2}`} size={12.5} />
  </g>
);

export interface KclNodeProps {
  nodeLabel: string;
  in1: string;
  in2: string;
  out1: string;
  out2: string;
}

export const KclNodeSvg: React.FC<KclNodeProps> = ({ nodeLabel, in1, in2, out1, out2 }) => {
  const in1Color = in1.includes('?') ? AMBER : BLUE;
  const in2Color = in2.includes('?') ? AMBER : BLUE;
  const out1Color = out1.includes('?') ? AMBER : EMERALD;
  const out2Color = out2.includes('?') ? AMBER : EMERALD;

  return (
    <g>
      <line x1={76} y1={62} x2={220} y2={120} stroke={in1Color} strokeWidth={2.8} />
      <polygon points="164,97 148,96 153,86" fill={in1Color} />
      <Label x={112} y={52} text={in1} color={in1Color} />

      <line x1={76} y1={178} x2={220} y2={120} stroke={in2Color} strokeWidth={2.8} />
      <polygon points="164,143 153,154 148,144" fill={in2Color} />
      <Label x={112} y={196} text={in2} color={in2Color} />

      <line x1={220} y1={120} x2={364} y2={62} stroke={out1Color} strokeWidth={2.8} />
      <polygon points="310,84 294,85 299,95" fill={out1Color} />
      <Label x={328} y={52} text={out1} color={out1Color} />

      <line x1={220} y1={120} x2={364} y2={178} stroke={out2Color} strokeWidth={2.8} />
      <polygon points="310,156 299,145 294,155" fill={out2Color} />
      <Label x={328} y={196} text={out2} color={out2Color} />

      <circle cx={220} cy={120} r={10} fill={INK} stroke="#FFFFFF" strokeWidth={3} />
      <Label x={220} y={154} text={nodeLabel} color={INK} size={13} />
      <Label x={122} y={124} text="Entran" color={BLUE} size={11.5} weight={500} />
      <Label x={318} y={124} text="Salen" color={EMERALD} size={11.5} weight={500} />
    </g>
  );
};

export interface KvlLoopProps {
  vs: string;
  v1: string;
  v2: string;
  v3: string;
  highlightV3?: boolean;
}

export const KvlLoopSvg: React.FC<KvlLoopProps> = ({ vs, v1, v2, v3, highlightV3 }) => (
  <g>
    <path
      d="M 88 100 L 88 52 L 188 52 M 244 52 L 348 52 L 348 94 M 348 150 L 348 192 L 244 192 M 188 192 L 88 192 L 88 142"
      fill="none"
      stroke={WIRE}
      strokeWidth={2.4}
      strokeLinejoin="round"
    />
    <VoltageSourceV cx={88} cy={121} />
    <ResistorH cx={216} cy={52} />
    <ResistorV cx={348} cy={122} />
    <ResistorH cx={216} cy={192} stroke={highlightV3 ? BLUE : WIRE} />

    <Label x={178} y={38} text="+" color={SUBTLE} size={12} />
    <Label x={254} y={38} text="−" color={SUBTLE} size={12} />
    <Label x={216} y={34} text={`V1 = ${v1}`} size={12.5} />
    <Label x={216} y={73} text="R1" color={SUBTLE} size={11} />

    <Label x={368} y={96} anchor="start" text="+" color={SUBTLE} size={12} />
    <Label x={368} y={154} anchor="start" text="−" color={SUBTLE} size={12} />
    <Label x={370} y={126} anchor="start" text={`V2=${v2}`} size={12.5} />
    <Label x={326} y={126} anchor="end" text="R2" color={SUBTLE} size={11} />

    <Label x={254} y={214} text="+" color={highlightV3 ? BLUE : SUBTLE} size={12} />
    <Label x={178} y={214} text="−" color={highlightV3 ? BLUE : SUBTLE} size={12} />
    <Label
      x={216}
      y={220}
      text={v3.includes('=') ? v3 : `V3 = ${v3}`}
      color={highlightV3 ? BLUE : INK}
      size={13}
    />
    <Label x={216} y={175} text="R3" color={SUBTLE} size={11} />

    <StackedSourceLabel x={58} y={125} anchor="end" text={vs} defaultName="VT" />

    <path
      d="M 194 118 A 22 22 0 1 1 216 140"
      fill="none"
      stroke={EMERALD}
      strokeWidth={1.8}
      strokeDasharray="4 3"
    />
    <ArrowHead x={216} y={140} dir="left" color={EMERALD} />
    <Label x={216} y={122} text="LVK" color={EMERALD} size={11.5} />
  </g>
);

export interface NodalSingleProps {
  nodeLabel: string;
  vs?: string;
  r1: string;
  r2: string;
  isLabel?: string;
  showGndHighlight?: boolean;
}

export const NodalSingleSvg: React.FC<NodalSingleProps> = ({
  nodeLabel,
  vs,
  r1,
  r2,
  isLabel,
  showGndHighlight,
}) => (
  <g>
    <line
      x1={vs ? 74 : 120}
      y1={186}
      x2={isLabel ? 346 : 220}
      y2={186}
      stroke={WIRE}
      strokeWidth={2.4}
    />
    <GroundSymbol cx={220} cy={186} stroke={showGndHighlight ? EMERALD : WIRE} />
    <Label
      x={244}
      y={214}
      anchor="start"
      text={!r1 && !r2 ? 'GND' : 'GND (0 V)'}
      color={showGndHighlight ? EMERALD : SUBTLE}
      size={11.5}
    />

    {vs ? (
      <g>
        <line x1={74} y1={186} x2={74} y2={142} stroke={WIRE} strokeWidth={2.4} />
        <line x1={74} y1={100} x2={74} y2={62} stroke={WIRE} strokeWidth={2.4} />
        <line x1={74} y1={62} x2={120} y2={62} stroke={WIRE} strokeWidth={2.4} />
        <line x1={176} y1={62} x2={220} y2={62} stroke={WIRE} strokeWidth={2.4} />
        <VoltageSourceV cx={74} cy={121} />
        <ResistorH cx={148} cy={62} />
        <StackedSourceLabel x={46} y={125} anchor="end" text={vs} defaultName="V1" />
        <Label x={148} y={42} text={r1 ? `R1=${r1}` : 'R1'} size={12.5} />
      </g>
    ) : (
      <g>
        <line x1={120} y1={62} x2={220} y2={62} stroke={WIRE} strokeWidth={2.4} />
        <line x1={120} y1={62} x2={120} y2={94} stroke={WIRE} strokeWidth={2.4} />
        <line x1={120} y1={150} x2={120} y2={186} stroke={WIRE} strokeWidth={2.4} />
        <ResistorV cx={120} cy={122} />
        <Label x={96} y={126} anchor="end" text={r1 ? `R1=${r1}` : 'R1'} size={12.5} />
      </g>
    )}

    <line x1={220} y1={62} x2={220} y2={94} stroke={WIRE} strokeWidth={2.4} />
    <line x1={220} y1={150} x2={220} y2={186} stroke={WIRE} strokeWidth={2.4} />
    <ResistorV cx={220} cy={122} />
    <Label x={240} y={126} anchor="start" text={r2 ? `R2=${r2}` : 'R2'} size={12.5} />

    {isLabel && (
      <g>
        <line x1={220} y1={62} x2={346} y2={62} stroke={WIRE} strokeWidth={2.4} />
        <line x1={346} y1={62} x2={346} y2={100} stroke={WIRE} strokeWidth={2.4} />
        <line x1={346} y1={142} x2={346} y2={186} stroke={WIRE} strokeWidth={2.4} />
        <CurrentSourceV cx={346} cy={121} direction="up" stroke={BLUE} />
        <ArrowHead x={286} y={62} dir="left" color={BLUE} />
        <Label x={374} y={125} anchor="start" text={isLabel} color={BLUE} />
      </g>
    )}

    {showGndHighlight && !r1 && !r2 && (
      <circle cx={220} cy={62} r={12} fill="#DBEAFE" opacity={0.8} />
    )}
    <circle cx={220} cy={62} r={6} fill={BLUE} stroke="#FFFFFF" strokeWidth={2.5} />
    <Label x={220} y={40} text={nodeLabel} color={BLUE} size={14} />
  </g>
);

export interface MeshTwoProps {
  v1: string;
  r1: string;
  r3: string;
  r2: string;
  i1Label: string;
  i2Label: string;
}

export const MeshTwoSvg: React.FC<MeshTwoProps> = ({ v1, r1, r3, r2, i1Label, i2Label }) => (
  <g>
    <path
      d="M 76 100 L 76 52 L 122 52 M 178 52 L 266 52 M 322 52 L 364 52 L 364 192 L 76 192 L 76 142"
      fill="none"
      stroke={WIRE}
      strokeWidth={2.4}
      strokeLinejoin="round"
    />
    <line x1={220} y1={52} x2={220} y2={94} stroke={WIRE} strokeWidth={2.4} />
    <line x1={220} y1={150} x2={220} y2={192} stroke={WIRE} strokeWidth={2.4} />
    <circle cx={220} cy={52} r={4} fill={WIRE} />
    <circle cx={220} cy={192} r={4} fill={WIRE} />

    <VoltageSourceV cx={76} cy={121} />
    <ResistorH cx={150} cy={52} />
    <ResistorV cx={220} cy={122} stroke={AMBER} />
    <ResistorH cx={294} cy={52} />

    <StackedSourceLabel x={46} y={125} anchor="end" text={v1} defaultName="V1" />
    <Label x={150} y={32} text={r1 ? `R1=${r1}` : 'R1'} size={12.5} />
    {r3 ? (
      <>
        <Label x={240} y={118} anchor="start" text="R3" color={AMBER} size={11.5} />
        <Label x={240} y={134} anchor="start" text={r3} color={AMBER} size={12.5} />
      </>
    ) : (
      <Label x={240} y={126} anchor="start" text="R3" color={AMBER} size={12.5} />
    )}
    <Label x={294} y={32} text={r2 ? `R2=${r2}` : 'R2'} size={12.5} />

    <path d="M 130 112 A 18 18 0 1 1 148 130" fill="none" stroke={BLUE} strokeWidth={2} />
    <ArrowHead x={148} y={130} dir="left" color={BLUE} />
    <Label x={148} y={154} text={i1Label} color={BLUE} size={i1Label.length > 6 ? 11.5 : 12.5} />

    <path d="M 288 112 A 18 18 0 1 1 306 130" fill="none" stroke={EMERALD} strokeWidth={2} />
    <ArrowHead x={306} y={130} dir="left" color={EMERALD} />
    <Label
      x={i2Label.length > 6 ? 298 : 306}
      y={154}
      text={i2Label}
      color={EMERALD}
      size={i2Label.length > 6 ? 11.5 : 12.5}
    />
  </g>
);

export interface NodalTwoSourcesProps {
  nodeLabel: string;
  v1: string;
  r1: string;
  v2: string;
  r2: string;
  r3: string;
}

export const NodalTwoSourcesSvg: React.FC<NodalTwoSourcesProps> = ({
  nodeLabel,
  v1,
  r1,
  v2,
  r2,
  r3,
}) => (
  <g>
    <line x1={74} y1={186} x2={366} y2={186} stroke={WIRE} strokeWidth={2.4} />
    <GroundSymbol cx={220} cy={186} />
    <Label x={244} y={214} anchor="start" text="GND (0 V)" color={SUBTLE} size={11.5} />

    <path
      d="M 74 186 L 74 142 M 74 100 L 74 62 L 118 62 M 174 62 L 220 62"
      fill="none"
      stroke={WIRE}
      strokeWidth={2.4}
    />
    <VoltageSourceV cx={74} cy={121} stroke={BLUE} fill="#EFF6FF" />
    <ResistorH cx={146} cy={62} />
    <StackedSourceLabel x={46} y={125} anchor="end" text={v1} defaultName="V1" color={BLUE} />
    <Label x={146} y={42} text={`R1=${r1}`} size={12.5} />

    <line x1={220} y1={62} x2={220} y2={94} stroke={WIRE} strokeWidth={2.4} />
    <line x1={220} y1={150} x2={220} y2={186} stroke={WIRE} strokeWidth={2.4} />
    <ResistorV cx={220} cy={122} />
    <Label x={240} y={126} anchor="start" text={`R3=${r3}`} size={12.5} />

    <path
      d="M 220 62 L 266 62 M 322 62 L 366 62 L 366 100 M 366 142 L 366 186"
      fill="none"
      stroke={WIRE}
      strokeWidth={2.4}
    />
    <VoltageSourceV cx={366} cy={121} stroke={AMBER} fill="#FFFBEB" />
    <ResistorH cx={294} cy={62} />
    <StackedSourceLabel x={394} y={125} anchor="start" text={v2} defaultName="V2" color={AMBER} />
    <Label x={294} y={42} text={`R2=${r2}`} size={12.5} />

    <circle cx={220} cy={62} r={6} fill={BLUE} stroke="#FFFFFF" strokeWidth={2.5} />
    <Label x={220} y={36} text={nodeLabel} color={BLUE} size={14} />
  </g>
);

export interface MeshThreeProps {
  highlightMesh?: 1 | 2 | 3;
}

export const MeshThreeSvg: React.FC<MeshThreeProps> = ({ highlightMesh }) => (
  <g>
    {highlightMesh === 2 && (
      <rect x={225} y={29} width={138} height={74} rx={4} fill="#EFF6FF" opacity={0.7} />
    )}

    <path
      d="M 84 101 L 84 28 L 364 28 L 364 38 M 84 143 L 84 216 L 364 216 L 364 188"
      fill="none"
      stroke={WIRE}
      strokeWidth={2.4}
      strokeLinejoin="round"
    />
    <line x1={224} y1={28} x2={224} y2={38} stroke={WIRE} strokeWidth={2.4} />
    <line x1={224} y1={94} x2={224} y2={118} stroke={WIRE} strokeWidth={2.4} />
    <line x1={224} y1={146} x2={224} y2={158} stroke={WIRE} strokeWidth={2.4} />
    <line x1={224} y1={202} x2={224} y2={216} stroke={WIRE} strokeWidth={2.4} />
    <line x1={224} y1={104} x2={266} y2={104} stroke={WIRE} strokeWidth={2.4} />
    <line x1={322} y1={104} x2={364} y2={104} stroke={WIRE} strokeWidth={2.4} />
    <line x1={364} y1={94} x2={364} y2={132} stroke={WIRE} strokeWidth={2.4} />

    <VoltageSourceV cx={84} cy={122} />
    <Label x={54} y={126} anchor="end" text="7 V" size={13} />

    <ResistorV cx={224} cy={66} stroke={highlightMesh === 2 ? BLUE : WIRE} />
    <Label
      x={208}
      y={70}
      anchor="end"
      text="1 Ω"
      color={highlightMesh === 2 ? BLUE : INK}
      size={12.5}
    />

    <ResistorH cx={294} cy={104} stroke={highlightMesh === 2 ? BLUE : WIRE} />
    <Label
      x={294}
      y={126}
      text="3 Ω"
      color={highlightMesh === 2 ? BLUE : INK}
      size={12.5}
    />

    <circle cx={224} cy={132} r={14} fill="#FFFBEB" stroke={AMBER} strokeWidth={2.2} />
    <text
      x={224}
      y={127}
      textAnchor="middle"
      dominantBaseline="middle"
      fill={AMBER}
      fontSize={12}
      fontWeight={800}
    >
      +
    </text>
    <text
      x={224}
      y={139}
      textAnchor="middle"
      dominantBaseline="middle"
      fill={AMBER}
      fontSize={12}
      fontWeight={800}
    >
      −
    </text>
    <Label x={204} y={136} anchor="end" text="6 V" color={AMBER} size={12.5} />

    <polyline
      points="224,158 224,162 217,166 231,172 217,178 231,184 217,190 231,196 224,199 224,202"
      fill="none"
      stroke={WIRE}
      strokeWidth={2.4}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Label x={208} y={184} anchor="end" text="2 Ω" size={12.5} />

    <ResistorV cx={364} cy={66} stroke={highlightMesh === 2 ? BLUE : WIRE} />
    <Label
      x={382}
      y={70}
      anchor="start"
      text="2 Ω"
      color={highlightMesh === 2 ? BLUE : INK}
      size={12.5}
    />

    <ResistorV cx={364} cy={160} />
    <Label x={382} y={164} anchor="start" text="1 Ω" size={12.5} />

    <circle cx={224} cy={28} r={3.5} fill={WIRE} />
    <circle cx={224} cy={104} r={3.5} fill={WIRE} />
    <circle cx={224} cy={216} r={3.5} fill={WIRE} />
    <circle cx={364} cy={104} r={3.5} fill={WIRE} />

    <path d="M 130 122 A 18 18 0 1 1 148 140" fill="none" stroke={SUBTLE} strokeWidth={2} />
    <ArrowHead x={148} y={140} dir="left" color={SUBTLE} />
    <Label x={148} y={126} text="I1" color={SUBTLE} size={12.5} />

    <path d="M 278 62 A 16 16 0 1 1 294 78" fill="none" stroke={BLUE} strokeWidth={2.2} />
    <ArrowHead x={294} y={78} dir="left" color={BLUE} />
    <Label x={294} y={66} text="I2" color={BLUE} size={12.5} />

    <path d="M 277 170 A 17 17 0 1 1 294 187" fill="none" stroke={EMERALD} strokeWidth={2} />
    <ArrowHead x={294} y={187} dir="left" color={EMERALD} />
    <Label x={294} y={174} text="I3" color={EMERALD} size={12.5} />
  </g>
);
