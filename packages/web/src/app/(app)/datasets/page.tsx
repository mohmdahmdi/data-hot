'use client';

import React from 'react';
import { PageTitle } from '@/components/PageTitle';
import Button from '@/components/Button';
import { FaDatabase, FaPlus } from 'react-icons/fa';
import DatasetFilters from '@/components/datasetExplorer/DatasetFilters';
import DatasetCard from '@/components/datasetExplorer/DatasetCard';
import RecentSearches from '@/components/datasetExplorer/RecentSearches';
import PopularTags from '@/components/datasetExplorer/PopularTags';
import TopContributors from '@/components/datasetExplorer/TopContributors';
import Skeleton from '@/components/Skeleton';
import EmptyState from '@/components/EmptyState';
import { useDatasets } from '@/hooks/useDatasets';

const Page = () => {
  const { Datasets, isLoadingDatasets } = useDatasets();

  return (
    <main className="page-container">
      <header className="flex justify-between items-center">
        <PageTitle
          title="Dataset Explorer"
          subtitle={
            isLoadingDatasets
              ? 'Browse, search and fork public datasets'
              : `Browse, search and fork public datasets · ${Datasets?.length ?? 0} datasets indexed`
          }
        />
        <div className="flex gap-x-2 h-fit">
          <Button onClick={() => {}} href="/datasets/new-dataset">
            <FaPlus />
            New dataset
          </Button>
        </div>
      </header>
      <DatasetFilters />
      <section className="grid grid-cols-5 mt-4 gap-4">
        <div className="col-span-4 grid grid-cols-3 gap-2">
          {isLoadingDatasets &&
            [...Array(9)].map((_, idx) => <Skeleton key={idx} className="h-56 w-full" />)}

          {!isLoadingDatasets && Datasets?.length === 0 && (
            <div className="col-span-3">
              <EmptyState
                icon={<FaDatabase />}
                title="No datasets yet"
                description="Be the first to publish a dataset to the registry."
                action={
                  <Button onClick={() => {}} href="/datasets/new-dataset" className="mt-2">
                    <FaPlus />
                    New dataset
                  </Button>
                }
              />
            </div>
          )}

          {Datasets?.map((dataset) => (
            <DatasetCard key={dataset.id} dataset={dataset} />
          ))}
        </div>
        <div className="space-y-2 sticky top-2 self-start">
          <RecentSearches />
          <PopularTags />
          <TopContributors />
        </div>
      </section>
    </main>
  );
};

export default Page;
