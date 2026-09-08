'use client';

import React from 'react';
import { FaSearch } from 'react-icons/fa';

const SearchSection = () => {
  return (
    <div className="flex items-center py-1 px-2 gap-x-1 border border-border bg-surface-secondary text-foreground w-[20vw]">
      <FaSearch className=''/>
      <input
        type="text"
        onChange={(e) => {
          console.log(e.target.value);
        }}
        className="outline-0 flex-1"
        placeholder='Search Datasets, Contributors...'
      />
      <span className="bg-surface border border-border px-1 py-0.5">⌘ K</span>
    </div>
  );
};

export default SearchSection;
