import services from '@/services/clientServices';
import { useApi } from './useApi';
import { ApiDataset } from '@/types/datasets';

export const useDataset = (id: string | undefined) => {
  return useApi<ApiDataset, 'Dataset'>(
    ['Dataset', id],
    () => services.getDataset(id as string),
    'Dataset',
    { enabled: !!id },
  );
};
