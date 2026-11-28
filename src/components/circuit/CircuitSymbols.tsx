import React from 'react';

export const CIRCUIT_COLORS = {
  wire: '#171E12',
  blue: '#006599',
  emerald: '#2B6C00',
  amber: '#D97D00',
  subtle: '#6F7B64',
  ink: '#171E12',
} as const;

export const ResistorH: React.FC<{
  cx: number;
  cy: number;
  stroke?: string;
}> = ({ cx, cy, stroke = CIRCUIT_COLORS.wire }) => {
  // Spans cx - 28 to cx + 28 (56px total) — ANSI/IEEE zigzag
  const d = [
    `M ${cx - 28} ${cy}`,
    `L ${cx - 22} ${cy}`,
    `L ${cx - 18} ${cy - 9}`,
    `L ${cx - 10} ${cy + 9}`,
    `L ${cx - 2} ${cy - 9}`,
    `L ${cx + 6} ${cy + 9}`,
    `L ${cx + 14} ${cy - 9}`,
    `L ${cx + 20} ${cy + 9}`,
    `L ${cx + 24} ${cy}`,
    `L ${cx + 28} ${cy}`,
  ].join(' ');

  return (
    <path
      d={d}
      fill="none"
      stroke={stroke}
      strokeWidth={2.4}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
};

export const ResistorV: React.FC<{
  cx: number;
  cy: number;
  stroke?: string;
}> = ({ cx, cy, stroke = CIRCUIT_COLORS.wire }) => {
  // Spans cy - 28 to cy + 28 (56px total) — ANSI/IEEE zigzag
  const d = [
    `M ${cx} ${cy - 28}`,
    `L ${cx} ${cy - 22}`,
    `L ${cx - 9} ${cy - 18}`,
    `L ${cx + 9} ${cy - 10}`,
    `L ${cx - 9} ${cy - 2}`,
    `L ${cx + 9} ${cy + 6}`,
    `L ${cx - 9} ${cy + 14}`,
    `L ${cx + 9} ${cy + 20}`,
    `L ${cx} ${cy + 24}`,
    `L ${cx} ${cy + 28}`,
  ].join(' ');

  return (
    <path
      d={d}
      fill="none"
      stroke={stroke}
      strokeWidth={2.4}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
};

export const VoltageSourceV: React.FC<{
  cx: number;
  cy: number;
  topPositive?: boolean;
  stroke?: string;
  fill?: string;
}> = ({
  cx,
  cy,
  topPositive = true,
  stroke = CIRCUIT_COLORS.wire,
  fill = '#FFFFFF',
}) => {
  const plusY = topPositive ? cy - 8 : cy + 9;
  const minusY = topPositive ? cy + 9 : cy - 8;

  return (
    <g>
      <circle cx={cx} cy={cy} r={21} fill={fill} stroke={stroke} strokeWidth={2.4} />
      {/* Plus sign */}
      <line
        x1={cx - 5}
        y1={plusY}
        x2={cx + 5}
        y2={plusY}
        stroke={stroke}
        strokeWidth={2.2}
        strokeLinecap="round"
      />
      <line
        x1={cx}
        y1={plusY - 5}
        x2={cx}
        y2={plusY + 5}
        stroke={stroke}
        strokeWidth={2.2}
        strokeLinecap="round"
      />
      {/* Minus sign */}
      <line
        x1={cx - 5}
        y1={minusY}
        x2={cx + 5}
        y2={minusY}
        stroke={stroke}
        strokeWidth={2.2}
        strokeLinecap="round"
      />
    </g>
  );
};

export const CurrentSourceV: React.FC<{
  cx: number;
  cy: number;
  direction?: 'up' | 'down';
  stroke?: string;
}> = ({ cx, cy, direction = 'up', stroke = CIRCUIT_COLORS.blue }) => (
  <g>
    <circle cx={cx} cy={cy} r={21} fill="#EFF6FF" stroke={stroke} strokeWidth={2.4} />
    <line
      x1={cx}
      y1={cy + 11}
      x2={cx}
      y2={cy - 11}
      stroke={stroke}
      strokeWidth={2.2}
      strokeLinecap="round"
    />
    {direction === 'up' ? (
      <polygon
        points={`${cx},${cy - 13} ${cx - 5},${cy - 4} ${cx + 5},${cy - 4}`}
        fill={stroke}
      />
    ) : (
      <polygon
        points={`${cx},${cy + 13} ${cx - 5},${cy + 4} ${cx + 5},${cy + 4}`}
        fill={stroke}
      />
    )}
  </g>
);

export const GroundSymbol: React.FC<{
  cx: number;
  cy: number;
  stroke?: string;
}> = ({ cx, cy, stroke = CIRCUIT_COLORS.wire }) => (
  <g>
    <line x1={cx} y1={cy} x2={cx} y2={cy + 12} stroke={stroke} strokeWidth={2.2} />
    <line
      x1={cx - 14}
      y1={cy + 12}
      x2={cx + 14}
      y2={cy + 12}
      stroke={stroke}
      strokeWidth={2.4}
      strokeLinecap="round"
    />
    <line
      x1={cx - 9}
      y1={cy + 18}
      x2={cx + 9}
      y2={cy + 18}
      stroke={stroke}
      strokeWidth={2.2}
      strokeLinecap="round"
    />
    <line
      x1={cx - 4}
      y1={cy + 24}
      x2={cx + 4}
      y2={cy + 24}
      stroke={stroke}
      strokeWidth={2.2}
      strokeLinecap="round"
    />
  </g>
);

export const ArrowHead: React.FC<{
  x: number;
  y: number;
  dir: 'right' | 'left' | 'down' | 'up';
  color?: string;
}> = ({ x, y, dir, color = CIRCUIT_COLORS.blue }) => {
  const pts =
    dir === 'right'
      ? `${x + 6},${y} ${x - 5},${y - 5} ${x - 5},${y + 5}`
      : dir === 'left'
        ? `${x - 6},${y} ${x + 5},${y - 5} ${x + 5},${y + 5}`
        : dir === 'down'
          ? `${x},${y + 6} ${x - 5},${y - 5} ${x + 5},${y - 5}`
          : `${x},${y - 6} ${x - 5},${y + 5} ${x + 5},${y + 5}`;
  return <polygon points={pts} fill={color} />;
};

export const Label: React.FC<{
  x: number;
  y: number;
  text: string;
  anchor?: 'start' | 'middle' | 'end';
  color?: string;
  size?: number;
  weight?: number;
}> = ({
  x,
  y,
  text,
  anchor = 'middle',
  color = CIRCUIT_COLORS.ink,
  size = 13.5,
  weight = 600,
}) => (
  <text
    x={x}
    y={y}
    textAnchor={anchor}
    fill={color}
    fontSize={size}
    fontWeight={weight}
    fontFamily="Source Code Pro, monospace"
  >
    {text}
  </text>
);
