import React from 'react';
import {
  ArrowHead,
  CIRCUIT_COLORS,
  Label,
  ResistorV,
  VoltageSourceV,
} from '../CircuitSymbols';

const { wire: WIRE, blue: BLUE, emerald: EMERALD, subtle: SUBTLE, ink: INK } = CIRCUIT_COLORS;

interface StackedSourceLabelProps {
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

interface SimpleLoopProps {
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
