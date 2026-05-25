import Button from '@/components/Button';
import React from 'react';
import { FaPlus } from 'react-icons/fa';
import { PageTitle } from '../../components/PageTitle';
import services from '@/services/serverServices';
import DatasetCard from '@/components/DatasetCard';
import DatasetFilters from '@/components/DatasetFilters';

interface PageProps {
  searchParams: Promise<{
    search?: string;
    type?: string;
    sort?: string;
  }>;
}

const Page = async ({ searchParams }: PageProps) => {
  const params = await searchParams;
  const datasets = await services.getDatasets();

  return (
    <section className="w-5xl">
      <PageTitle title="Datasets" subtitle="create and manage your datasets!" />

      <DatasetFilters
        search={params.search ?? ''}
        type={params.type ?? ''}
        sort={params.sort ?? ''}
      />

      <article className="grid grid-cols-2 gap-4 mt-4">
        {datasets.data.map((ds, idx) => (
          <DatasetCard key={`ds-idx-${idx}`} dataset={ds} />
        ))}
      </article>
    </section>
  );
};

export default Page;
