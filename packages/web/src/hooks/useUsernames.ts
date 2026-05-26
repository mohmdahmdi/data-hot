import services from '@/services/clientServices';
import { useApi } from './useApi';
import { Username } from '@/types/users';

export const useUsernames = ({ search }: { search?: string }) => {
  return useApi<Username[], 'Usernames'>(
    ['Usernames', search],
    () => services.getUsernames(search),
    'Usernames',
  );
};
