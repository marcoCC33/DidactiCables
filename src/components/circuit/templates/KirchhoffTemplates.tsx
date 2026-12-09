import React from 'react';
import {
  ArrowHead,
  CIRCUIT_COLORS,
  Label,
  ResistorH,
  ResistorV,
  VoltageSourceV,
} from '../CircuitSymbols';
import { StackedSourceLabel } from './SimpleLoopTemplates';

const { wire: WIRE, blue: BLUE, emerald: EMERALD, amber: AMBER, subtle: SUBTLE, ink: INK } =
  CIRCUIT_COLORS;

interface KclNodeProps {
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

interface KvlLoopProps {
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
