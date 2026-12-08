import React from 'react';
import { CurrentDividerSvg } from '../../../templates';

export const CircuitU2N4Example: React.FC = () => (
  <CurrentDividerSvg
    it="15 A"
    r1="10 Ω"
    r2="5 Ω"
    i1Label="I1 = ?"
    i2Label="I2 = ?"
    highlightBranch="r1"
  />
);
