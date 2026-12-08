import React from 'react';
import { SimpleLoopSvg } from '../../../templates';

export const CircuitU1N1Example: React.FC = () => (
  <SimpleLoopSvg
    voltageLabel="VT = 12 V"
    resistorLabel="R = 4 Ω"
    currentLabel="I = ?"
    highlightPart="current"
  />
);
