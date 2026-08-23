import { useMutation, useQuery } from '@tanstack/react-query';
import * as formService from '@/services/clientServices/form.client';
import { errorMessage } from '@/utils/toasts';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function extractErrorMessage(error: any, fallback: string): string {
  const message = error?.response?.data?.message ?? error?.message ?? fallback;
  return Array.isArray(message) ? message[0] : message;
}

export function usePublicForm(id: string | undefined) {
  const query = useQuery({
    queryKey: ['PublicForm', id],
    queryFn: () => formService.getPublicForm(id as string),
    enabled: !!id,
    retry: false,
  });

  return { Form: query.data, isLoadingForm: query.isLoading, isErrorForm: query.isError };
}

export function useSubmitPublicForm() {
  return useMutation({
    mutationFn: ({
      id,
      values,
      channel,
    }: {
      id: string;
      values: Record<string, unknown>;
      channel?: string;
    }) => formService.submitPublicForm(id, values, channel),
    onError: (error) => {
      errorMessage(extractErrorMessage(error, 'Could not submit — check the form and try again'));
    },
  });
}
