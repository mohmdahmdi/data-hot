import { useMutation, useQueryClient } from '@tanstack/react-query';
import * as formService from '@/services/clientServices/form.client';
import { successMessage, errorMessage } from '@/utils/toasts';
import { CreateFormPayload, UpdateFormPayload } from '@/types/forms';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function extractErrorMessage(error: any, fallback: string): string {
  const message = error?.response?.data?.message ?? error?.message ?? fallback;
  return Array.isArray(message) ? message[0] : message;
}

export function useCreateForm() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateFormPayload) => formService.createForm(payload),
    onSuccess: (form) => {
      void queryClient.invalidateQueries({ queryKey: ['Forms', form.dataset?.id] });
      successMessage('Form created');
    },
    onError: (error) => {
      errorMessage(extractErrorMessage(error, 'Failed to create form'));
    },
  });
}

export function useUpdateForm() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: UpdateFormPayload }) =>
      formService.updateForm(id, payload),
    onSuccess: (form) => {
      queryClient.setQueryData(['Form', form.id], form);
      void queryClient.invalidateQueries({ queryKey: ['Forms', form.dataset?.id] });
      successMessage('Form saved');
    },
    onError: (error) => {
      errorMessage(extractErrorMessage(error, 'Failed to save form'));
    },
  });
}

export function useDeleteForm() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id }: { id: string; datasetId: string }) => formService.deleteForm(id),
    onSuccess: (_data, { datasetId }) => {
      void queryClient.invalidateQueries({ queryKey: ['Forms', datasetId] });
      successMessage('Form deleted');
    },
    onError: (error) => {
      errorMessage(extractErrorMessage(error, 'Failed to delete form'));
    },
  });
}
