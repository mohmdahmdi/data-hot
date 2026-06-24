import { CreateDatasetPayload } from '@/app/datasets/new-dataset/page';
import services from '@/services/clientServices';
import { useMutation } from '@tanstack/react-query';
import type { DefaultError } from '@tanstack/react-query';
import { redirect } from 'next/navigation';

export const useCreateDataset = (onError: (error: DefaultError) => void) => {
  return useMutation({
    mutationFn: (body: CreateDatasetPayload) => services.postDataset(body),
    onError,
    onSuccess: () => {
      redirect('/dataset');
    },
  });
};
