import { useMutation, useQueryClient } from '@tanstack/react-query';
import * as adminService from '@/services/clientServices/admin.client';
import { successMessage, errorMessage } from '@/utils/toasts';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function extractErrorMessage(error: any, fallback: string): string {
  const message = error?.response?.data?.message ?? error?.message ?? fallback;
  return Array.isArray(message) ? message[0] : message;
}

export function usePublishDataset() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => adminService.publishDataset(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['Datasets'] });
      successMessage('Dataset published');
    },
    onError: (error) => errorMessage(extractErrorMessage(error, 'Failed to publish dataset')),
  });
}

export function useArchiveDataset() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => adminService.archiveDataset(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['Datasets'] });
      successMessage('Dataset archived');
    },
    onError: (error) => errorMessage(extractErrorMessage(error, 'Failed to archive dataset')),
  });
}

export function useDeleteDataset() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => adminService.deleteDataset(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['Datasets'] });
      successMessage('Dataset deleted');
    },
    onError: (error) => errorMessage(extractErrorMessage(error, 'Failed to delete dataset')),
  });
}
