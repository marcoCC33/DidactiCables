import React from 'react';
import { Series3Svg } from '../../../templates';

export const CircuitU2N4E4: React.FC = () => (
  <Series3Svg
    voltageLabel="VT = 45 V"
    r1="15 Ω"
    r2="20 Ω"
    r3="15 Ω"
    currentLabel="IT"
    v1Label="V1 = ?"
    highlightResistor="r1"
  />
);
