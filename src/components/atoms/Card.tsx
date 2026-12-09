import React from 'react';

export type CardPadding = 'sm' | 'md' | 'lg';

export interface CardProps {
  as?: 'div' | 'section' | 'article';
  padding?: CardPadding;
  className?: string;
  children: React.ReactNode;
}

const PADDING_CLASSES: Record<CardPadding, string> = {
  sm: 'p-4 sm:p-5',
  md: 'p-5 sm:p-8',
  lg: 'p-6 sm:p-8',
};

export const Card: React.FC<CardProps> = ({
  as: Component = 'div',
  padding = 'md',
  className = '',
  children,
}) => {
  return (
    <Component className={`duo-card ${PADDING_CLASSES[padding]} ${className}`.trim()}>
      {children}
    </Component>
  );
};
