import React from 'react';
import { SeriesParallelSvg } from '../../../templates';

export const CircuitU3N5E3: React.FC = () => (
  <SeriesParallelSvg
    voltageLabel="VS = 18 V"
    r1="3 Ω"
    r2="6 Ω"
    r3="6 Ω"
    currentLabel="IT = 3 A"
    v1Label="V1 = 9 V"
    v2Label="V2 = ?"
    v3Label="V3 = ?"
  />
);
