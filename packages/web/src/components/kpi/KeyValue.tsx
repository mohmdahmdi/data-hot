import React, { ReactNode } from 'react';

type Props = {
  fields: { key: string; value: ReactNode }[];
};

const KeyValue = ({ fields }: Props) => {
  return (
    <div className='w-full flex flex-col gap-y-2'>
      {fields.map((item, idx) => (
        <div key={`key-val-${idx}`} className="flex justify-between">
          <p className='text-gray-500'>{item.key}</p>
          <p className='font-semibold'>{item.value}</p>
        </div>
      ))}
    </div>
  );
};

export default KeyValue;
