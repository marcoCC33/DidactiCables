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
} from '../CircuitSymbols';
import { StackedSourceLabel } from './SimpleLoopTemplates';

const { wire: WIRE, blue: BLUE, emerald: EMERALD, amber: AMBER, subtle: SUBTLE, ink: INK } =
  CIRCUIT_COLORS;

interface NodalSingleProps {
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

interface MeshTwoProps {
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

interface NodalTwoSourcesProps {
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

interface MeshThreeProps {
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
