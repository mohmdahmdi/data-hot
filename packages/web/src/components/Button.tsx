import React, { ReactNode } from 'react';
import clsx from 'clsx';
import Link from 'next/link';

const ButtonStyled = {
  primary: 'bg-black text-white hover:bg-neutral-800',
  'primary-outlined': 'border border-black text-black hover:bg-neutral-100',
  neutral: 'bg-neutral-200 text-black hover:bg-neutral-300',
  'neutral-outlined': 'border border-gray-300 text-gray-500 hover:bg-gray-50 bg-white',
  secondary: 'bg-white text-black border border-neutral-300 hover:bg-neutral-100',
  'secondary-outlined': 'border border-neutral-500 text-black hover:border-black',
};

const DisabledStyle = {
  primary: 'bg-neutral-300 text-neutral-500',
  'primary-outlined': 'border border-neutral-300 text-neutral-400',
  neutral: 'bg-neutral-200 text-neutral-400',
  'neutral-outlined': 'border border-neutral-200 text-neutral-400',
  secondary: 'bg-white text-neutral-400 border border-neutral-200',
  'secondary-outlined': 'border border-neutral-200 text-neutral-400',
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
