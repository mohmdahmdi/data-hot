import React from 'react';
import clsx from 'clsx';
import { FaArrowTrendDown, FaArrowTrendUp } from 'react-icons/fa6';

type Props = {
  title: string;
  valuePercent: number;
  trendTitle: string;
  trend: number;
};

const Progress = ({ title, valuePercent, trendTitle, trend }: Props) => {
  return (
    <div className="flex flex-col gap-y-2">
      <div className="flex justify-between items-center">
        <p>{title}</p>
        <p>{valuePercent}%</p>
      </div>
      <div className="bg-surface-secondary h-1 w-full">
        <div className="bg-foreground-muted h-full" style={{ width: `${valuePercent}%` }} />
      </div>
      <div className="flex items-center gap-x-1 text-foreground-muted">
        {trend > 0 ? <FaArrowTrendUp /> : trend < 0 ? <FaArrowTrendDown /> : null}
        <span>{trend}</span>
        <p>{trendTitle}</p>
      </div>
    </div>
  );
};

export default Progress;
