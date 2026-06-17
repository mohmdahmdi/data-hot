import React from 'react';
import { IconType } from 'react-icons/lib';
import clsx from 'clsx';

type Props = {
  icon: IconType;
  title: string;
  onClick: () => void;
  active?: boolean;
  open: boolean;
};

const SideBarItem = ({ icon, title, onClick, active, open }: Props) => {
  return (
    <div
      onClick={onClick}
      className={clsx(
        `flex items-center cursor-pointer px-2 py-2 transition-colors duration-200 hover:text-neutral-50 w-fit`,
        active ? 'text-black bg-white' : 'text-neutral-300 hover:text-neutral-50',
        open && 'w-[15vw]! gap-2',
      )}
    >
      {icon({ size: 15, color: active ? 'black' : 'neutral-300' })}
      <span className={clsx(active ? 'text-black' : '', !open && 'invisible w-0')}>{title}</span>
    </div>
  );
};

export default SideBarItem;
