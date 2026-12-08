import React from 'react';
import { SimpleLoopSvg } from '../../../templates';

export const CircuitU1N1E2: React.FC = () => (
  <SimpleLoopSvg
    voltageLabel="VT = 18 V"
    resistorLabel="R = 6 Ω"
    currentLabel="I = ?"
    highlightPart="current"
  />
);
