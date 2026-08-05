'use client';

import { PageTitle } from '@/components/PageTitle';
import DatasetsModerationTable from '@/components/admin/datasets/DatasetsModerationTable';
import { useDatasets } from '@/hooks/useDatasets';

const Page = () => {
  const { Datasets, isLoadingDatasets } = useDatasets();

  return (
    <main className="page-container">
      <PageTitle
        title="Datasets"
        subtitle={
          isLoadingDatasets
            ? 'Moderate platform datasets'
            : `Moderate platform datasets · ${Datasets?.length ?? 0} total`
        }
      />

      <DatasetsModerationTable datasets={Datasets ?? []} isLoading={isLoadingDatasets} />
    </main>
  );
};

export default Page;
