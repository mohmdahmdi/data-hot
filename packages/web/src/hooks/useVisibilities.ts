import services from '@/services/clientServices';
import { useApi } from './useApi';
import { Visibility } from '@/types/datasets';

export const useVisibilities = () => {
  return useApi<Visibility[], 'Visibilities'>(
    ['Visibilities'],
    () => services.getVisibilities(),
    'Visibilities',
  );
};
