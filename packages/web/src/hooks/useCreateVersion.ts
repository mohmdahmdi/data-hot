import { useMutation, useQueryClient } from '@tanstack/react-query';
import services from '@/services/clientServices';
import { successMessage } from '@/utils/toasts';

export const useCreateVersion = (
  datasetId: string,
  onProgress: (percent: number) => void,
  onError: (message: string) => void,
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ file, changelog }: { file: File; changelog?: string }) =>
      services.createDatasetVersion(datasetId, file, changelog, onProgress),
    onSuccess: () => {
      successMessage('Version uploaded and converted to Parquet');
      void queryClient.invalidateQueries({ queryKey: ['Dataset', datasetId] });
      void queryClient.invalidateQueries({ queryKey: ['DatasetPreview', datasetId] });
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onError: (error: any) => {
      const message =
        error?.response?.data?.message ?? error?.message ?? 'Failed to upload version';
      onError(Array.isArray(message) ? message[0] : message);
    },
  });
};
