import React, { ReactNode } from 'react';

type Props = {
  title: string;
  subtitle: string;
  icon: ReactNode;
  value: string;
  footer: ReactNode;
};

const KpiCard = ({title, subtitle, icon, value, footer}:Props) => {
  return (
    <div className='flex flex-col bg-white p-4 w-1/4 border border-gray-300'>
      <div className='flex justify-between'>
        <p className='flex flex-col'>
          <span className='tracking-wider \'>{title.toUpperCase()}</span>
          <span className='font-jetbrains text-xs text-gray-400'>{subtitle}</span>
        </p>
        {icon}
      </div>
      <p className='text-3xl font-thin '>{value}</p>
      {footer}
    </div>
  );
};

export default KpiCard;
