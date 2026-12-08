import React from 'react';
import { SimpleLoopSvg } from '../../../templates';

export const CircuitU1N2E1: React.FC = () => (
  <SimpleLoopSvg
    voltageLabel="VT = 127 V"
    resistorLabel="R"
    currentLabel="I = ?"
    topNote="Secadora: P = 1,200 W"
    highlightPart="current"
  />
);
