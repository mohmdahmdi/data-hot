import { CreateDatasetPayload } from '@/types/datasets';
import services from '@/services/clientServices';
import { useMutation } from '@tanstack/react-query';
import type { DefaultError } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';

export const useCreateDataset = (onError: (error: DefaultError) => void) => {
  const router = useRouter();

  return useMutation({
    mutationFn: (body: CreateDatasetPayload) => services.postDataset(body),
    onError,
    onSuccess: () => {
      router.push('/datasets');
    },
  });
};
