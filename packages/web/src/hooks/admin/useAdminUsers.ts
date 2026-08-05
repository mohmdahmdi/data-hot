import { useApi } from '@/hooks/useApi';
import * as adminService from '@/services/clientServices/admin.client';
import { AdminUserFilters } from '@/types/admin';

export function useAdminUsers(filters?: AdminUserFilters) {
  return useApi(
    ['AdminUsers', filters],
    () => adminService.getAdminUsers(filters),
    'AdminUsers',
  );
}

export function useAdminUser(id: string | undefined) {
  return useApi(
    ['AdminUser', id],
    () => adminService.getAdminUser(id as string),
    'AdminUser',
    { enabled: !!id },
  );
}
