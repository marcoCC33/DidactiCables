import React from 'react';
import { SimpleLoopSvg } from '../../../templates';

export const CircuitU1N1E4: React.FC = () => (
  <SimpleLoopSvg
    voltageLabel="VT = 9 V"
    resistorLabel="R = ?"
    currentLabel="I = 300 mA"
    highlightPart="resistor"
  />
);
