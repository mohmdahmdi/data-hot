import { useApi } from '@/hooks/useApi';
import * as adminService from '@/services/clientServices/admin.client';

export function useAllowedInputTypes() {
  return useApi(
    ['AllowedInputTypes'],
    () => adminService.getAllowedInputTypes(),
    'AllowedInputTypes',
  );
}
