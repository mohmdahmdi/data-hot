import React from 'react';
import { FaSearch } from 'react-icons/fa';
import { RiListSettingsLine } from 'react-icons/ri';

const filterGroups = {
  dataType: ['All', 'Tabular', 'Image', 'Text', 'ML Features'],
  industry: ['Healthcare', 'Finance', 'Tech', 'Retail'],
  size: ['S', 'M', 'L', 'XL'],
};

const DatasetFilters = () => {
  return (
    <div className="w-full rounded-md border-gray-300 border bg-white p-4 shadow-sm">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
        <div className="flex flex-1 overflow-hidden rounded border-gray-300 border">
          <input
            type="text"
            placeholder="Search by name, tag, domain, contributor..."
            className="flex-1 px-4 py-3 text-sm outline-none"
          />

          <button className="flex items-center gap-2 bg-black px-6 text-sm font-medium text-white transition hover:bg-neutral-800">
            <FaSearch size={14} />
            Search
          </button>

          <button className="flex items-center gap-2 border-gray-300 border-l px-5 text-sm hover:bg-gray-50">
            <RiListSettingsLine size={18} />
            Advanced
          </button>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-5 text-sm">
        <span className="font-semibold uppercase tracking-wide text-gray-500">Filters:</span>

        <div className="flex items-center gap-2">
          <span className="text-gray-500">Data Type</span>

          <div className="flex overflow-hidden rounded border-gray-300 border">
            {filterGroups.dataType.map((item, index) => (
              <button
                key={item}
                className={`border-gray-300 border-r px-3 py-1.5 text-xs transition last:border-r-0 ${
                  index === 0 ? 'bg-black text-white' : 'bg-white hover:bg-gray-100'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-gray-500">Industry</span>

          <div className="flex overflow-hidden rounded border-gray-300 border">
            {filterGroups.industry.map((item) => (
              <button
                key={item}
                className={`border-gray-300 border-r px-3 py-1.5 text-xs transition last:border-r-0 ${
                  item === 'Finance' ? 'bg-black text-white' : 'bg-white hover:bg-gray-100'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-gray-500">Size</span>

          <div className="flex overflow-hidden rounded border-gray-300 border">
            {filterGroups.size.map((item) => (
              <button
                key={item}
                className={`border-gray-300 border-r px-3 py-1.5 text-xs transition  last:border-r-0 ${
                  item === 'L' ? 'bg-black text-white' : 'bg-white hover:bg-gray-100'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 border-gray-300 border-t pt-4 text-sm text-gray-600 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span>
            Showing <strong>248</strong> results for
          </span>

          <span className="rounded border-gray-300 border bg-gray-100 px-2 py-1 text-xs">
            Finance ✕
          </span>

          <span className="rounded border-gray-300 border bg-gray-100 px-2 py-1 text-xs">
            Size: L ✕
          </span>

          <button className="text-blue-600 hover:underline">Clear all</button>
        </div>

        <div className="flex items-center gap-3">
          <span>Sort by:</span>

          <select className="rounded border-gray-300 border px-2 py-1 text-sm outline-none">
            <option>Relevance</option>
            <option>Newest</option>
            <option>Oldest</option>
          </select>

          <button className="rounded border-gray-300 border p-2 hover:bg-gray-100">☷</button>

          <button className="rounded border-gray-300 border bg-black p-2 text-white">☰</button>
        </div>
      </div>
    </div>
  );
};

export default DatasetFilters;
