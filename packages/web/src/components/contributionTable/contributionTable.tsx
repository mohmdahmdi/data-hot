import React from 'react';
import Table from './Table';

const ContributionTable = () => {
  return (
    <div className='col-span-3 flex-1 border border-neutral-100 min-h-0 relative"'>
      <div className="flex items-center justify-between p-3 border-b border-neutral-100 bg-gray-100 h-14">
        <div className="flex gap-x-3 items-center">
          <p className="flex text-black items-center gap-x-2">
            <span className="w-2 h-2 bg-black"></span>
            <span>CONTRIBUTION TABLE</span>
          </p>
          <p className="flex gap-x-2 border border-gray-400 py-1 text-xs px-2 text-gray-500">
            <span>12</span>
            <span>datasets</span>
          </p>
        </div>
      </div>
      <Table />
    </div>
  );
};

export default ContributionTable;
