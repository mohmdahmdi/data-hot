import services from '@/services/clientServices';
import { useApi } from './useApi';
import { Status } from '@/types/datasets';

export const useStatus = () => {
  return useApi<Status[], 'Status'>(
    ['Status'],
    () => services.getStatus(),
    'Status',
  );
};
