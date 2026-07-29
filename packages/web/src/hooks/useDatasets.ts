import services from '@/services/clientServices';
import { useApi } from './useApi';
import { ApiDataset, DatasetFilters } from '@/types/datasets';

export const useDatasets = (filters?: DatasetFilters) => {
  return useApi<ApiDataset[], 'Datasets'>(
    ['Datasets', filters],
    () => services.getDatasets(filters),
    'Datasets',
  );
};
