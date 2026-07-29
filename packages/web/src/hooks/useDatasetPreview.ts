import services from '@/services/clientServices';
import { useApi } from './useApi';
import { DatasetPreview } from '@/types/datasets';

export const useDatasetPreview = (id: string | undefined, enabled: boolean) => {
  return useApi<DatasetPreview, 'Preview'>(
    ['DatasetPreview', id],
    () => services.getDatasetPreview(id as string),
    'Preview',
    { enabled: !!id && enabled, retry: false },
  );
};
