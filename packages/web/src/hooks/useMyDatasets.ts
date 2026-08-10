import services from '@/services/clientServices';
import { useApi } from './useApi';
import { MyDatasets } from '@/types/datasets';

export const useMyDatasets = () => {
  return useApi<MyDatasets, 'Datasets'>(
    ['Datasets', 'mine'],
    () => services.getMyDatasets(),
    'Datasets',
  );
};
