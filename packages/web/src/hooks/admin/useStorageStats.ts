import { useApi } from '@/hooks/useApi';
import * as adminService from '@/services/clientServices/admin.client';

export function useStorageStats() {
  return useApi(['StorageStats'], () => adminService.getStorageStats(), 'StorageStats');
}
