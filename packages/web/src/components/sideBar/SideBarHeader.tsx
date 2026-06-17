import React from 'react';
import { IconType } from 'react-icons/lib';
import clsx from 'clsx';

type Props = {
  icon: IconType;
  title: string;
  onClick: () => void;
  open: boolean
};

const SideBarHeader = ({ icon, title, onClick, open }: Props) => {
  return (
    <div
      onClick={onClick}
      className={`flex items-center gap-2 cursor-pointer px-2 py-2 transition-colors duration-200 w-full font-bold text-lg h-11`}
    >
      {icon({ size: 15, color: 'white' })}
      <span className={clsx("text-white", !open && 'hidden!')}>{title}</span>
    </div>
  );
};

export default SideBarHeader;
