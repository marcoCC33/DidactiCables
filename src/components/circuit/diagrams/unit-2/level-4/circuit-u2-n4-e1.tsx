import React from 'react';
import { Series3Svg } from '../../../templates';

export const CircuitU2N4E1: React.FC = () => (
  <Series3Svg
    voltageLabel="VT = 5.5 V"
    r1="2.2 kΩ"
    r2="5.6 kΩ"
    r3="1.0 kΩ"
    currentLabel="IT"
    v2Label="V2 = ?"
    highlightResistor="r2"
  />
);
