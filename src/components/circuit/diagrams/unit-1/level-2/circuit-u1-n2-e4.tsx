import React from 'react';
import { SimpleLoopSvg } from '../../../templates';

export const CircuitU1N2E4: React.FC = () => (
  <SimpleLoopSvg
    voltageLabel="VT = ?"
    resistorLabel="R"
    currentLabel="I"
    topNote="Datos conocidos: P y R"
    highlightPart="source"
  />
);
