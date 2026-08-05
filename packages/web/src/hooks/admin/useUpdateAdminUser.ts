import { useMutation, useQueryClient } from '@tanstack/react-query';
import * as adminService from '@/services/clientServices/admin.client';
import { successMessage, errorMessage } from '@/utils/toasts';
import { AdminUpdateUserPayload } from '@/types/admin';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function extractErrorMessage(error: any, fallback: string): string {
  const message = error?.response?.data?.message ?? error?.message ?? fallback;
  return Array.isArray(message) ? message[0] : message;
}

export function useUpdateAdminUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: AdminUpdateUserPayload }) =>
      adminService.updateAdminUser(id, payload),
    onSuccess: (updated) => {
      queryClient.invalidateQueries({ queryKey: ['AdminUsers'] });
      queryClient.setQueryData(['AdminUser', updated.id], updated);
      successMessage('User updated');
    },
    onError: (error) => {
      errorMessage(extractErrorMessage(error, 'Failed to update user'));
    },
  });
}

export function useDeleteAdminUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => adminService.deleteAdminUser(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['AdminUsers'] });
      successMessage('User deleted');
    },
    onError: (error) => {
      errorMessage(extractErrorMessage(error, 'Failed to delete user'));
    },
  });
}
