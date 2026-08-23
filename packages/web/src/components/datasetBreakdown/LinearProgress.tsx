import React from 'react';

type Props = {
  title: string;
  value: number;
  valuefrom: number;
  color: 'gray-300' | 'black' | 'neutral-300' ;
};

const LinearProgress = ({ title, valuefrom, value, color }: Props) => {
  return (
    <div className="w-full grid grid-cols-12 items-center my-3">
      <p className="col-span-3 text-foreground-muted">{title}</p>
      <div className="col-span-8 bg-surface-secondary h-2">
        <div className={`bg-${color} h-full`} style={{ width: `${(value / valuefrom) * 100}%` }} />
      </div>
      <span className="col-span-1 text-right">{value}</span>
    </div>
  );
};

export default LinearProgress;

