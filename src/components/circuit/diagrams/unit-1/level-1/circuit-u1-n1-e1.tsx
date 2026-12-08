import React from 'react';
import { SimpleLoopSvg } from '../../../templates';

export const CircuitU1N1E1: React.FC = () => (
  <SimpleLoopSvg
    voltageLabel="VT = 12 V"
    resistorLabel="R"
    currentLabel="I"
    highlightPart="current"
  />
);
