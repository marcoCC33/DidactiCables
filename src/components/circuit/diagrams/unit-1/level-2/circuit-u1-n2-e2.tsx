import React from 'react';
import { SimpleLoopSvg } from '../../../templates';

export const CircuitU1N2E2: React.FC = () => (
  <SimpleLoopSvg
    voltageLabel="VT = 127 V"
    resistorLabel="R = ?"
    currentLabel="I = 9.45 A"
    topNote="P = 1,200 W"
    highlightPart="resistor"
  />
);
