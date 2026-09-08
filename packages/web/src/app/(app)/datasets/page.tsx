'use client';

import React, { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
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
import { DatasetFilters as DatasetFiltersType } from '@/types/datasets';

const DatasetsExplorer = () => {
  const searchParams = useSearchParams();
  const initialQ = searchParams.get('q')?.trim() || undefined;
  const [filters, setFilters] = useState<DatasetFiltersType>(() => ({
    searchValue: initialQ,
  }));
  const { Datasets, isLoadingDatasets } = useDatasets(filters);
  const hasActiveFilters = Object.values(filters).some((v) => v !== undefined && v !== '');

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
      <DatasetFilters
        filters={filters}
        onFiltersChange={setFilters}
        resultsCount={Datasets?.length}
      />
      <section className="grid grid-cols-5 mt-4 gap-4">
        <div className="col-span-4 grid grid-cols-3 gap-2">
          {isLoadingDatasets &&
            [...Array(9)].map((_, idx) => <Skeleton key={idx} className="h-56 w-full" />)}

          {!isLoadingDatasets && Datasets?.length === 0 && (
            <div className="col-span-3">
              <EmptyState
                icon={<FaDatabase />}
                title={hasActiveFilters ? 'No matching datasets' : 'No datasets yet'}
                description={
                  hasActiveFilters
                    ? 'Try adjusting or clearing your filters.'
                    : 'Be the first to publish a dataset to the registry.'
                }
                action={
                  hasActiveFilters ? (
                    <Button onClick={() => setFilters({})} className="mt-2">
                      Clear filters
                    </Button>
                  ) : (
                    <Button onClick={() => {}} href="/datasets/new-dataset" className="mt-2">
                      <FaPlus />
                      New dataset
                    </Button>
                  )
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

const Page = () => (
  <Suspense
    fallback={
      <main className="page-container">
        <Skeleton className="h-10 w-64" />
      </main>
    }
  >
    <DatasetsExplorer />
  </Suspense>
);

export default Page;
