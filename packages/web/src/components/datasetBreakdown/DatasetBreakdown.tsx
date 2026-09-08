import React from 'react';
import LinearProgress from './LinearProgress';
import KeyValue from '../kpi/KeyValue';

const topDomains = ['finance', 'ml', 'healthcare', 'education', 'gaming', 'ecommerce'];

const DatasetBreakdown = () => {
  return (
    <div className="col-span-1 h-full border-border border bg-surface">
      <div className="flex items-center justify-between border-b border-border px-6 h-14 bg-surface-secondary">
        <div className="flex items-center gap-3">
          <div className="h-2 w-2 bg-foreground" />
          <h2 className="text-sm font-medium uppercase tracking-[0.18em]">Dataset Breakdown</h2>
        </div>
      </div>
      <div className="flex-1 p-4">
        <h3 className="text-foreground-muted tracking-wide font-light">BY STATUS</h3>
        <LinearProgress color="black" title="Verified" value={8} valuefrom={10} />
        <LinearProgress color="gray-300" title="Pending" value={4} valuefrom={10} />
        <LinearProgress color="neutral-300" title="Draft" value={4} valuefrom={10} />
        <div className="w-full h-px bg-surface-secondary mb-4" />
        <h3 className="text-foreground-muted tracking-wide font-light">TOP DOMAINS</h3>
        <div className="flex gap-1 mt-2 mb-4 flex-wrap">
          {topDomains.map((domain) => (
            <div key={domain} className="border border-border text-foreground-muted px-2 py-1 text-xs">
              {domain}
            </div>
          ))}
        </div>
        <div className="w-full h-px bg-surface-secondary mb-4" />
        <h3 className="text-foreground-muted tracking-wide font-light mb-3">COMPLIANCE COVERAGE</h3>
        <KeyValue
          fields={[
            { key: 'GDPR', value: <span className='p-1 bg-neutral-500 font-jetbrains text-xs text-white px-2 font-light'>4 datasets</span> },
            { key: 'SOC2', value: <span className='p-1 bg-neutral-500 font-jetbrains text-xs text-white px-2 font-light'>3 datasets</span> },
            { key: 'PII-flagged', value: <span className='p-1 bg-neutral-500 font-jetbrains text-xs text-white px-2 font-light'>2 datasets</span> },
          ]}
        />
      </div>
    </div>
  );
};

export default DatasetBreakdown;
