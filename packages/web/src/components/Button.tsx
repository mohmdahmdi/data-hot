import React, { ReactNode } from 'react';
import clsx from 'clsx';
import Link from 'next/link';

const ButtonStyled = {
  primary: 'bg-foreground text-background hover:opacity-80',
  'primary-outlined': 'border border-foreground text-foreground hover:bg-surface-secondary',
  neutral: 'bg-surface-secondary text-foreground hover:opacity-90',
  'neutral-outlined':
    'border border-border text-foreground-muted hover:bg-surface-secondary bg-surface',
  secondary: 'bg-surface text-foreground border border-border hover:bg-surface-secondary',
  'secondary-outlined': 'border border-foreground-muted text-foreground hover:border-foreground',
};

const DisabledStyle = {
  primary: 'bg-surface-secondary text-foreground-muted',
  'primary-outlined': 'border border-border text-foreground-muted',
  neutral: 'bg-surface-secondary text-foreground-muted',
  'neutral-outlined': 'border border-border text-foreground-muted',
  secondary: 'bg-surface text-foreground-muted border border-border',
  'secondary-outlined': 'border border-border text-foreground-muted',
};
export type ButtonProps = {
  children: ReactNode;
  underlined?: boolean;
  disabled?: boolean;
  icon?: ReactNode;
  style?: keyof typeof ButtonStyled;
  onClick: () => void;
  className?: string;
  href?: string;
};

const Button = ({
  children,
  underlined = false,
  disabled = false,
  icon,
  style = 'primary',
  className,
  onClick,
  href,
}: ButtonProps) => {
  return !href ? (
    <button
      className={`flex justify-center items-center gap-x-2 transition-colors duration-300 w-fit px-3 py-2 cursor-pointer
                ${clsx(underlined && !disabled && ' underline ', disabled ? 'cursor-default pointer-events-none ' + DisabledStyle[style] : ButtonStyled[style], className)}`}
      onClick={onClick}
    >
      {children}
      {icon}
    </button>
  ) : (
    <Link
      href={href}
      className={`flex justify-center items-center gap-x-2 transition-colors duration-300 w-fit px-3 py-2 cursor-pointer
                ${clsx(underlined && !disabled && ' underline ', disabled ? 'cursor-default pointer-events-none ' + DisabledStyle[style] : ButtonStyled[style], className)}`}
      onClick={onClick}
    >
      {children}
      {icon}
    </Link>
  );
};

export default Button;
