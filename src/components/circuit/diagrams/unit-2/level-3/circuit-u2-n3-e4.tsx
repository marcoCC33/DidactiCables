import React from 'react';
import { SeriesParallelSvg } from '../../../templates';

export const CircuitU2N3E4: React.FC = () => (
  <SeriesParallelSvg
    voltageLabel="VS = 22 V"
    r1="5 Ω"
    r2="15 Ω"
    r3="10 Ω"
    currentLabel="IT = ?"
  />
);
