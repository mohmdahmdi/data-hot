import React, { ReactNode } from 'react';
import clsx from 'clsx';

type Props = {
  fields: { key: string; value: ReactNode }[];
  className?: string;
};

const KeyValue = ({ fields, className }: Props) => {
  return (
    <div className={clsx('w-full flex flex-col gap-y-2', className)}>
      {fields.map((item, idx) => (
        <div key={`key-val-${idx}`} className="flex justify-between">
          <p className='text-foreground-muted'>{item.key}</p>
          <p className='font-semibold'>{item.value}</p>
        </div>
      ))}
    </div>
  );
};

export default KeyValue;
