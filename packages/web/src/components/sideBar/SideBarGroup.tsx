import React from 'react';
import clsx from 'clsx';

type Props = {
  title: string;
  open: boolean;
};

const SideBarGroup = ({ title, open }: Props) => {
  return (
    <p className={clsx('text-neutral-300 px-2 mt-2 tracking-[3px]', !open && 'invisible w-0')}>
      {title.toUpperCase()}
    </p>
  );
}

export default SideBarGroup;
