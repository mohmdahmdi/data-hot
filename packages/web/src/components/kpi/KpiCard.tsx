import React, { ReactNode } from 'react';

type Props = {
  title: string;
  subtitle: string;
  icon: ReactNode;
  value: string;
  valueSub?: string;
  footer: ReactNode;
};

const KpiCard = ({ title, subtitle, icon, value, valueSub, footer }: Props) => {
  return (
    <div className="flex flex-col bg-white p-4 col-span-1 border border-gray-300">
      <div className="flex justify-between">
        <p className="flex flex-col">
          <span className="tracking-wider \">{title.toUpperCase()}</span>
          <span className="font-jetbrains text-xs text-gray-500">{subtitle}</span>
        </p>
        {icon}
      </div>
      <div className="flex items-end my-6 gap-x-3">
        <p className="text-5xl font-thin">{value}</p>
        {valueSub && <span className="font-jetbrains text-sm text-gray-500">{valueSub}</span>}
      </div>
      {footer}
    </div>
  );
};

export default KpiCard;
