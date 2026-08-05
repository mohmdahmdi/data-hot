import { useApi } from '@/hooks/useApi';
import * as adminService from '@/services/clientServices/admin.client';
import { AuditLogFilters } from '@/types/admin';

export function useAuditLog(filters?: AuditLogFilters) {
  return useApi(['AuditLog', filters], () => adminService.getAuditLog(filters), 'AuditLog');
}
