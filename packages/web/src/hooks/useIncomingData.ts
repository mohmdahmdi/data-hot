import { useApi } from '@/hooks/useApi';
import * as formService from '@/services/clientServices/form.client';

export function useIncomingDataOverview() {
  return useApi(['IncomingDataOverview'], () => formService.getIncomingDataOverview(), 'Overview');
}
