import React from 'react';
import {
  ArrowHead,
  CIRCUIT_COLORS,
  CurrentSourceV,
  Label,
  ResistorH,
  ResistorV,
  VoltageSourceV,
} from '../CircuitSymbols';
import { StackedSourceLabel } from './SimpleLoopTemplates';

const { wire: WIRE, blue: BLUE, emerald: EMERALD, subtle: SUBTLE, ink: INK } = CIRCUIT_COLORS;

interface Series3Props {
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

interface Parallel2Props {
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

interface SeriesParallelProps {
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

interface CurrentDividerProps {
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
