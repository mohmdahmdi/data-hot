import React from 'react';
import Table from './Table';

const ContributionTable = () => {
  return (
    <div className='col-span-3 flex-1 border border-border min-h-0 relative"'>
      <div className="flex items-center justify-between p-3 border-b border-border bg-surface-secondary h-14">
        <div className="flex gap-x-3 items-center">
          <p className="flex text-foreground items-center gap-x-2">
            <span className="w-2 h-2 bg-foreground"></span>
            <span>CONTRIBUTION TABLE</span>
          </p>
          <p className="flex gap-x-2 border border-foreground-muted py-1 text-xs px-2 text-foreground-muted">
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
