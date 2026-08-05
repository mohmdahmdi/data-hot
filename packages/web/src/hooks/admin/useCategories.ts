import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useApi } from '@/hooks/useApi';
import * as adminService from '@/services/clientServices/admin.client';
import { successMessage, errorMessage } from '@/utils/toasts';
import { CreateCategoryPayload, UpdateCategoryPayload } from '@/types/admin';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function extractErrorMessage(error: any, fallback: string): string {
  const message = error?.response?.data?.message ?? error?.message ?? fallback;
  return Array.isArray(message) ? message[0] : message;
}

export function useCategories() {
  return useApi(['AdminCategories'], () => adminService.getAllCategories(), 'Categories');
}

export function useCreateCategory() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateCategoryPayload) => adminService.createCategory(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['AdminCategories'] });
      successMessage('Category created');
    },
    onError: (error) => errorMessage(extractErrorMessage(error, 'Failed to create category')),
  });
}

export function useUpdateCategory() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: UpdateCategoryPayload }) =>
      adminService.updateCategory(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['AdminCategories'] });
      successMessage('Category updated');
    },
    onError: (error) => errorMessage(extractErrorMessage(error, 'Failed to update category')),
  });
}

export function useDeleteCategory() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => adminService.deleteCategory(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['AdminCategories'] });
      successMessage('Category deleted');
    },
    onError: (error) => errorMessage(extractErrorMessage(error, 'Failed to delete category')),
  });
}
