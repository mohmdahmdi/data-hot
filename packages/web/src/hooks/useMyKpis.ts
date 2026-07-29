import services from '@/services/clientServices';
import { useApi } from './useApi';
import { UserKpis } from '@/types/users';

export const useMyKpis = () => {
  return useApi<UserKpis, 'Kpis'>(['UserKpis', 'mine'], () => services.getMyKpis(), 'Kpis');
};
