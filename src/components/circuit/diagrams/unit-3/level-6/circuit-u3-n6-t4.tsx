import React from 'react';
import {
  ArrowHead,
  CIRCUIT_COLORS,
  Label,
  ResistorH,
  ResistorV,
  VoltageSourceV,
} from '../../../CircuitSymbols';
import { StackedSourceLabel } from '../../../templates';

const { wire: WIRE, blue: BLUE, emerald: EMERALD, amber: AMBER, subtle: SUBTLE } = CIRCUIT_COLORS;

export const CircuitU3N6T4: React.FC = () => (
  <g>
    {/* Outer two-mesh frame */}
    <path
      d="M 74 100 L 74 48 L 118 48 M 174 48 L 266 48 M 322 48 L 366 48 L 366 186 L 74 186 L 74 142"
      fill="none"
      stroke={WIRE}
      strokeWidth={2.4}
      strokeLinejoin="round"
    />

    {/* Shared branch R3 */}
    <line x1={220} y1={48} x2={220} y2={88} stroke={WIRE} strokeWidth={2.4} />
    <line x1={220} y1={144} x2={220} y2={186} stroke={WIRE} strokeWidth={2.4} />
    <circle cx={220} cy={48} r={4} fill={WIRE} />
    <circle cx={220} cy={186} r={4} fill={WIRE} />

    <VoltageSourceV cx={74} cy={121} />
    <StackedSourceLabel x={46} y={125} anchor="end" text="V1" defaultName="V1" />

    <ResistorH cx={146} cy={48} />
    <Label x={146} y={30} text="R1" color={SUBTLE} size={12} />

    <ResistorH cx={294} cy={48} />
    <Label x={294} y={30} text="R2" color={SUBTLE} size={12} />

    {/* Highlighted shared resistor R3 = 2 Ω */}
    <ResistorV cx={220} cy={116} stroke={AMBER} />
    <Label x={220} y={30} text="R3 = 2 Ω" color={AMBER} size={12.5} />

    {/* Opposing current arrows alongside R3 */}
    <line x1={198} y1={94} x2={198} y2={136} stroke={BLUE} strokeWidth={2} />
    <ArrowHead x={198} y={136} dir="down" color={BLUE} />

    <line x1={242} y1={138} x2={242} y2={96} stroke={EMERALD} strokeWidth={2} />
    <ArrowHead x={242} y={96} dir="up" color={EMERALD} />

    {/* Mesh 1 clockwise arrow */}
    <path d="M 118 112 A 16 16 0 1 1 134 128" fill="none" stroke={BLUE} strokeWidth={2} />
    <ArrowHead x={134} y={128} dir="left" color={BLUE} />
    <Label x={134} y={152} text="I1 = 5 A" color={BLUE} size={12} />

    {/* Mesh 2 clockwise arrow */}
    <path d="M 290 112 A 16 16 0 1 1 306 128" fill="none" stroke={EMERALD} strokeWidth={2} />
    <ArrowHead x={306} y={128} dir="left" color={EMERALD} />
    <Label x={306} y={152} text="I2 = 2.5 A" color={EMERALD} size={12} />

    {/* Net current summary at bottom */}
    <Label
      x={220}
      y={214}
      text="En R3: I1 − I2 = 5 − 2.5 = 2.5 A   ·   V = 5 V"
      color={AMBER}
      size={11.5}
    />
  </g>
);
