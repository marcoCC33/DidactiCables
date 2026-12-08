import React from 'react';
import {
  ArrowHead,
  CIRCUIT_COLORS,
  GroundSymbol,
  Label,
  ResistorH,
  ResistorV,
  VoltageSourceV,
} from '../../../CircuitSymbols';

const { wire: WIRE, blue: BLUE, emerald: EMERALD, subtle: SUBTLE, ink: INK } = CIRCUIT_COLORS;

export const CircuitU3N6T3: React.FC = () => (
  <g>
    {/* Ground bus */}
    <line x1={84} y1={190} x2={326} y2={190} stroke={WIRE} strokeWidth={2.4} />
    <GroundSymbol cx={326} cy={190} stroke={EMERALD} />
    <Label x={350} y={216} anchor="start" text="GND (0 V)" color={EMERALD} size={11.5} />

    {/* Left voltage source and top wire to R1 and VA */}
    <path
      d="M 84 190 L 84 153 M 84 111 L 84 68 L 146 68 M 202 68 L 326 68"
      fill="none"
      stroke={WIRE}
      strokeWidth={2.4}
      strokeLinejoin="round"
    />
    <VoltageSourceV cx={84} cy={132} stroke={BLUE} fill="#EFF6FF" />
    <Label x={54} y={136} anchor="end" text="12 V" color={BLUE} size={13} />

    {/* Top-left node V1 = 12 V */}
    <circle cx={84} cy={68} r={10} fill="#DBEAFE" opacity={0.85} />
    <circle cx={84} cy={68} r={5} fill={BLUE} stroke="#FFFFFF" strokeWidth={2} />
    <Label x={84} y={40} text="V1 = 12 V" color={BLUE} size={13} />

    {/* Highlighted R1 with polarity and voltage difference */}
    <ResistorH cx={174} cy={68} stroke={BLUE} />
    <Label x={174} y={46} text="R1 = 4 Ω" color={BLUE} size={12.5} />
    <Label x={144} y={92} text="+" color={BLUE} size={12} />
    <Label x={204} y={92} text="−" color={BLUE} size={12} />
    <Label x={174} y={110} text="12 V − 8 V = 4 V" color={SUBTLE} size={11} />

    {/* Current arrow I = 1 A with generous clearance */}
    <ArrowHead x={262} y={68} dir="right" color={EMERALD} />
    <Label x={262} y={52} text="I = 1 A" color={EMERALD} size={12} />

    {/* Branch from VA to GND through R2 */}
    <line x1={326} y1={68} x2={326} y2={104} stroke={WIRE} strokeWidth={2.4} />
    <line x1={326} y1={160} x2={326} y2={190} stroke={WIRE} strokeWidth={2.4} />
    <ArrowHead x={326} y={90} dir="down" color={BLUE} />
    <ResistorV cx={326} cy={132} />
    <Label x={346} y={128} anchor="start" text="R2" color={INK} size={12} />
    <Label x={346} y={145} anchor="start" text="I = VA / R2" color={SUBTLE} size={11} />

    {/* Top-right node VA = 8 V */}
    <circle cx={326} cy={68} r={10} fill="#DBEAFE" opacity={0.85} />
    <circle cx={326} cy={68} r={5} fill={BLUE} stroke="#FFFFFF" strokeWidth={2} />
    <Label x={326} y={40} text="VA = 8 V" color={BLUE} size={13} />
  </g>
);
