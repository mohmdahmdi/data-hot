import React from 'react';
import { IconType } from 'react-icons/lib';
import clsx from 'clsx';

type Props = {
  icon: IconType;
  title: string;
  onClick: () => void;
  open: boolean;
};

const SideBarHeader = ({ icon: Icon, title, onClick, open }: Props) => {
  return (
    <div onClick={onClick} className="flex items-center h-11 px-3 overflow-hidden cursor-pointer">
      <Icon size={15} className="shrink-0 text-white" />

      <span
        className={clsx(
          'ml-3 whitespace-nowrap font-bold text-lg text-white transition-all duration-200',
          open ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2 pointer-events-none',
        )}
      >
        {title}
      </span>
    </div>
  );
};

export default SideBarHeader;
