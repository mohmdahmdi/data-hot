import React from 'react';
import clsx from 'clsx';

type Props = {
  title: string;
  open: boolean;
};

const SideBarGroup = ({ title, open }: Props) => {
  return (
    <div className="overflow-hidden px-2 mt-4 h-6 flex items-center">
      <p
        className={clsx(
          'text-neutral-500 text-xs tracking-[3px] whitespace-nowrap transition-all duration-200',
          open ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2 pointer-events-none',
        )}
      >
        {title.toUpperCase()}
      </p>
    </div>
  );
};

export default SideBarGroup;
