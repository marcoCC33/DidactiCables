import React from 'react';

export type ButtonVariant = 'green' | 'blue' | 'violet' | 'amber' | 'red' | 'surface';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  green: 'duo-btn-green',
  blue: 'duo-btn-blue',
  violet: 'duo-btn-violet',
  amber: 'duo-btn-amber',
  red: 'duo-btn-red',
  surface: 'duo-btn-surface',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'px-3.5 py-2 text-xs sm:text-sm',
  md: 'px-6 py-3 text-sm sm:text-base',
  lg: 'px-8 py-3.5 text-sm sm:text-base',
};

const DISABLED_CLASSES =
  'rounded-[16px] font-display font-extrabold bg-[#E5E7EB] text-[#6F7B64] border-2 border-[#D1D5DB] cursor-not-allowed';

export const Button: React.FC<ButtonProps> = ({
  variant = 'green',
  size = 'md',
  fullWidth = false,
  disabled = false,
  type = 'button',
  className = '',
  children,
  ...rest
}) => {
  const baseClass = disabled ? DISABLED_CLASSES : `${VARIANT_CLASSES[variant]} cursor-pointer`;
  const widthClass = fullWidth ? 'w-full' : '';

  return (
    <button
      type={type}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 ${SIZE_CLASSES[size]} ${baseClass} ${widthClass} ${className}`.trim()}
      {...rest}
    >
      {children}
    </button>
  );
};
