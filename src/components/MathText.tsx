import React from 'react';
import { SafeMathLine } from './Formula';

interface MathTextProps {
  text: string;
  className?: string;
}

export const MathText: React.FC<MathTextProps> = ({ text, className }) => {
  return (
    <span className={className}>
      <SafeMathLine text={text} />
    </span>
  );
};
