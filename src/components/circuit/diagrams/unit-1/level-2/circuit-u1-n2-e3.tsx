import React from 'react';
import { SimpleLoopSvg } from '../../../templates';

export const CircuitU1N2E3: React.FC = () => (
  <SimpleLoopSvg
    voltageLabel="VT = 20 V"
    resistorLabel="R"
    currentLabel="I = 35 mA"
    topNote="Calcular P en R"
    highlightPart="resistor"
  />
);
