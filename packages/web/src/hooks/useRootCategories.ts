import services from '@/services/clientServices';
import { useApi } from './useApi';
import { CategoryRoot } from '@/types/datasets';

export const useRootCategories = () => {
  return useApi<CategoryRoot[], 'RootCategories'>(['RootCategories'], () => services.getRootCategories(), 'RootCategories');
};
