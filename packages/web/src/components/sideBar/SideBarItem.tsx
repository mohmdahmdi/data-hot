import React from 'react';
import { IconType } from 'react-icons/lib';
import clsx from 'clsx';
import Link from 'next/link';

type Props = {
  icon: IconType;
  title: string;
  href: string;
  active?: boolean;
  open: boolean;
};

const SideBarItem = ({ icon: Icon, title, href, active, open }: Props) => {
  return (
    <Link
      href={href}
      className={clsx(
        'flex items-center h-10 px-3 cursor-pointer overflow-hidden transition-colors duration-200',
        active
          ? 'bg-white text-black'
          : 'text-neutral-300 hover:text-neutral-50 hover:bg-neutral-900',
      )}
    >
      <Icon size={15} className="shrink-0" />

      <span
        className={clsx(
          'ml-3 whitespace-nowrap transition-all duration-200',
          open ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2 pointer-events-none',
        )}
      >
        {title}
      </span>
    </Link>
  );
};

export default SideBarItem;
