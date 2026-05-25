import services from '@/services/clientServices';
import { useApi } from './useApi';
import { License } from '@/types/datasets';

export const useLicenses = () => {
  return useApi<License[], 'Licenses'>(['Licenses'], () => services.getLicenses(), 'Licenses');
};
