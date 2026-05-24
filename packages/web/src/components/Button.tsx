import React, { ReactNode } from 'react';
import clsx from 'clsx';

const ButtonStyled = {
  primary: 'bg-primary-800 hover:bg-primary-900',
  'primary-outlined':
    'border border-primary-700 hover:border-primary-800 text-primary-700 hover:text-primary-700',
  neutral: 'bg-neutral-700 hover:bg-neutral-800',
  'neutral-outlined':
    'border border-neutral-700 hover:border-neutral-800 text-neutral-700 hover:text-neutral-700',
  secondary: 'bg-secondary-700 hover:bg-secondary-800',
  'secondary-outlined':
    'border border-secondary-700 hover:border-secondary-800 text-secondary-700 hover:text-secondary-700',
};

const DisabledStyle = {
  primary: 'bg-primary-500',
  'primary-outlined': 'border border-primary-500 text-primary-500',
  neutral: 'bg-neutral-500',
  'neutral-outlined': 'border border-neutral-500 text-neutral-500',
  secondary: 'bg-secondary-500',
  'secondary-outlined': 'border border-secondary-500 text-secondary-500',
};

export type ButtonProps = {
  children: ReactNode;
  underlined?: boolean;
  disabled?: boolean;
  icon?: ReactNode;
  style?: keyof typeof ButtonStyled;
  onClick: () => void;
  className?: string;
};

const Button = ({
  children,
  underlined = false,
  disabled = false,
  icon,
  style = 'primary',
  className,
  onClick
}: ButtonProps) => {
  return (
    <button
      className={`flex justify-center items-center gap-x-2 transition-colors duration-300 w-fit px-3 py-1 rounded cursor-pointer
                ${clsx(underlined && !disabled && ' underline ', disabled ? 'cursor-default pointer-events-none ' + DisabledStyle[style] : ButtonStyled[style], className)}`}
      onClick={onClick}
    >
      {children}
      {icon}
    </button>
  );
};

export default Button;
