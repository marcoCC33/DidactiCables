import React from 'react';
import { Series3Svg } from '../../../templates';

export const CircuitU2N3Example1: React.FC = () => (
  <Series3Svg
    voltageLabel="VT = 15 V"
    r1="5 Ω"
    r2="15 Ω"
    r3="10 Ω"
    currentLabel="IT = ?"
  />
);
