import React from 'react';
import { SeriesParallelSvg } from '../../../templates';

export const CircuitU2N3Example2: React.FC = () => (
  <SeriesParallelSvg
    voltageLabel="VS = 12 V"
    r1="4 Ω"
    r2="4 Ω"
    r3="4 Ω"
    currentLabel="IT = ?"
  />
);
