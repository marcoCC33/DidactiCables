import React from 'react';
import { CurrentDividerSvg } from '../../../templates';

export const CircuitU2N4E2: React.FC = () => (
  <CurrentDividerSvg
    it="8 A"
    r1="2.2 kΩ"
    r2="4.7 kΩ"
    i1Label="I1 = ?"
    i2Label="I2"
    highlightBranch="r1"
  />
);
