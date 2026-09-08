import React from 'react';
import { FaPlus, FaSearch } from 'react-icons/fa';
import { IoClose } from 'react-icons/io5';

const recentSearches = [
  {
    keyWord: 'Finance',
    filters: ['Verified', 'L'],
    rowsCount: 257,
  },
  {
    keyWord: 'ML Features',
    filters: ['Tabular'],
    rowsCount: 25,
  },
  {
    keyWord: 'Healthcare',
    filters: ['GDPR', 'PII'],
    rowsCount: 92,
  },
  {
    keyWord: 'Geospatial',
    filters: ['Image', 'XL'],
    rowsCount: 433,
  },
  {
    keyWord: 'Healthcare',
    filters: ['GDPR', 'PII'],
    rowsCount: 92,
  },
];

const RecentSearches = () => {
  return (
    <div className="col-span-1 flex h-fit max-h-[30vh] justify-between border border-border flex-col min-h-0 relative">
      <div className="flex items-center justify-between p-3 border-b border-border bg-surface-secondary h-14">
        <p className="flex text-foreground items-center gap-x-2">
          <span className="w-2 h-2 bg-foreground"></span>
          <span>RECENT SEARCHES</span>
        </p>
        <p className="flex text-foreground-muted items-center gap-x-1 border border-border px-3 bg-surface cursor-pointer">
          <FaPlus />
          <span>save current</span>
        </p>
      </div>
      <div className="bg-surface h-full overflow-y-auto divide-y divide-border">
        {recentSearches.map((se, idx) => (
          <div
            key={`search-hist-${idx}`}
            className="flex items-center py-2 px-3 gap-x-2 text-foreground hover:bg-surface-secondary"
          >
            <FaSearch />
            <div className="w-full">
              <p className="flex items-center">
                {se.keyWord}
                {se.filters.map((f) => ` . ${f}`)}
              </p>
              <p className="font-jetbrains text-xs text-foreground-muted">{se.rowsCount} results</p>
            </div>
            <IoClose />
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentSearches;
