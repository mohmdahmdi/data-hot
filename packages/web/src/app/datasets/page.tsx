'use client';

import React from 'react';
import { PageTitle } from '../../components/PageTitle';
import Button from '@/components/Button';
import { FaFileExport, FaPlus } from 'react-icons/fa';
import DatasetFilters from '../../components/datasetExplorer/DatasetFilters';
import DatasetCard from '@/components/datasetExplorer/DatasetCard';
import RecentSearches from '../../components/datasetExplorer/RecentSearches';
import PopularTags from '../../components/datasetExplorer/PopularTags';
import TopContributors from '../../components/datasetExplorer/TopContributors';

const Page = () => {
  return (
    <main className="page-container">
      <header className="flex justify-between items-center">
        <PageTitle
          title="Dataset Explorer"
          subtitle="Browse, search and fork public datasets · 2,841 datasets indexed"
        />
        <div className="flex gap-x-2 h-fit">
          <Button onClick={() => {}} href='/datasets/new-dataset'>
            <FaPlus />
            New dataset
          </Button>
          <Button onClick={() => {}} style="neutral-outlined" href='/'>
            <FaFileExport />
            New dataset
          </Button>
        </div>
      </header>
      <DatasetFilters />
      <section className="grid grid-cols-5 mt-4 gap-4">
        <div className="col-span-4 grid grid-cols-3 gap-2">
          {[...Array(18)].map((_, idx) => (
            <DatasetCard key={`dataset-idx-${idx}`} />
          ))}
        </div>
        <div className='space-y-2 sticky top-2 self-start'>
          <RecentSearches />
          <PopularTags />
          <TopContributors />
        </div>
      </section>
    </main>
  );
};

export default Page;
