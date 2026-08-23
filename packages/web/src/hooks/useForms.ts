import { useApi } from '@/hooks/useApi';
import * as formService from '@/services/clientServices/form.client';

export function useFormsByDataset(datasetId: string | undefined) {
  return useApi(
    ['Forms', datasetId],
    () => formService.getFormsByDataset(datasetId as string),
    'Forms',
    { enabled: !!datasetId },
  );
}

export function useForm(id: string | undefined) {
  return useApi(['Form', id], () => formService.getForm(id as string), 'Form', {
    enabled: !!id,
  });
}
