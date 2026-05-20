import React, { ReactNode } from 'react';
import L from 'next/link';
import { FaLink } from 'react-icons/fa';
import clsx from 'clsx';

export type LinkProps = {
  href: string;
  children: ReactNode;
  underlined?: boolean;
  disabled?: boolean;
  arrowIcon?: boolean;
  background?: boolean;
};

const Link = ({
  href,
  children,
  underlined = true,
  disabled = false,
  arrowIcon = true,
  background = false,
}: LinkProps) => {
  return (
    <L
      href={href}
      className={`hover:text-secondary-700 flex items-center gap-x-2 transition-colors duration-300 w-fit px-3 py-1 rounded
                ${clsx(underlined && !disabled && 'underline', disabled && 'text-neutral-200! cursor-default pointer-events-none', background && 'bg-neutral-600/50')}`}
    >
      {children}
      {arrowIcon && <FaLink />}
    </L>
  );
};

export default Link;
