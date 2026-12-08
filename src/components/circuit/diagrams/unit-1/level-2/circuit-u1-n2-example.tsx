import React from 'react';
import { SimpleLoopSvg } from '../../../templates';

export const CircuitU1N2Example: React.FC = () => (
  <SimpleLoopSvg
    voltageLabel="VT = 20 V"
    resistorLabel="R = ?"
    currentLabel="I = 35 mA"
    highlightPart="resistor"
  />
);
