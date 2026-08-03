import { useApi } from '@/hooks/useApi';
import * as reviewService from '@/services/clientServices/review.client';
import { ReviewQueueFilters } from '@/types/review';

export function useReviews(filters?: ReviewQueueFilters) {
  return useApi(['Reviews', filters], () => reviewService.getReviewQueue(filters), 'Reviews');
}
