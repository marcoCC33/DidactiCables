import React from 'react';
import { SimpleLoopSvg } from '../../../templates';

export const CircuitU1N1E3: React.FC = () => (
  <SimpleLoopSvg
    voltageLabel="VT = ?"
    resistorLabel="R = 8 Ω"
    currentLabel="I = 2.5 A"
    highlightPart="source"
  />
);
