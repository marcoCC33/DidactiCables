import React from 'react';
import { KclNodeSvg } from '../../../templates';

export const CircuitU3N5Example: React.FC = () => (
  <KclNodeSvg
    nodeLabel="Nodo A"
    in1="I1 = 1 A"
    in2="I3 = 2 A"
    out1="I2 = 2.5 A"
    out2="IL = ?"
  />
);
