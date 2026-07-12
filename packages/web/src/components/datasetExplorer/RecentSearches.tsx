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
    <div className="col-span-1 flex h-fit max-h-[30vh] justify-between border border-neutral-100 flex-col min-h-0 relative">
      <div className="flex items-center justify-between p-3 border-b border-neutral-100 bg-gray-100 h-14">
        <p className="flex text-black items-center gap-x-2">
          <span className="w-2 h-2 bg-black"></span>
          <span>RECENT SEARCHES</span>
        </p>
        <p className="flex text-gray-500 items-center gap-x-1 border border-gray-300 px-3 bg-white cursor-pointer">
          <FaPlus />
          <span>save current</span>
        </p>
      </div>
      <div className="bg-white h-full overflow-y-auto divide-y divide-neutral-50">
        {recentSearches.map((se, idx) => (
          <div
            key={`search-hist-${idx}`}
            className="flex items-center py-2 px-3 gap-x-2 text-neutral-700 hover:bg-gray-100"
          >
            <FaSearch />
            <div className="w-full">
              <p className="flex items-center">
                {se.keyWord}
                {se.filters.map((f) => ` . ${f}`)}
              </p>
              <p className="font-jetbrains text-xs text-gray-500">{se.rowsCount} results</p>
            </div>
            <IoClose />
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentSearches;
