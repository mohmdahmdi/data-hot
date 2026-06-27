'use client';

import React from 'react';
import { PageTitle } from '../../components/PageTitle';
import Button from '@/components/Button';
import { FaFileExport, FaPlus } from 'react-icons/fa';
import DatasetFilters from '../../components/datasetExplorer/DatasetFilters';
import DatasetCard from '@/components/datasetExplorer/DatasetCard';

const Page = () => {
  return (
    <main className="page-container">
      <header className="flex justify-between items-center">
        <PageTitle
          title="Dataset Explorer"
          subtitle="Browse, search and fork public datasets · 2,841 datasets indexed"
        />
        <div className="flex gap-x-2 h-fit">
          <Button onClick={() => {}}>
            <FaPlus />
            New dataset
          </Button>
          <Button onClick={() => {}} style="neutral-outlined">
            <FaFileExport />
            New dataset
          </Button>
        </div>
      </header>
      <DatasetFilters />
      <div className="grid grid-cols-4 gap-2 mt-4">
        {[...Array(12)].map((_, idx) => (
          <DatasetCard key={`dataset-idx-${idx}`} />
        ))}
      </div>
    </main>
  );
};

export default Page;
