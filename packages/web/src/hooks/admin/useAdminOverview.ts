import { useApi } from '@/hooks/useApi';
import * as adminService from '@/services/clientServices/admin.client';

export function useAdminOverview() {
  return useApi(['AdminOverview'], () => adminService.getAdminOverview(), 'Overview');
}
