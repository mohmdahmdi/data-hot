'use client';

import { axiosClient } from '@/lib/AxiosConfig';
import {
  RecordStatus,
  ReviewContribution,
  ReviewDecision,
  ReviewQueueFilters,
} from '@/types/review';

export async function getReviewQueue(filters?: ReviewQueueFilters): Promise<ReviewContribution[]> {
  const res = await axiosClient.get('/contributions', { params: filters });
  return res.data;
}

export async function getReviewContribution(id: string): Promise<ReviewContribution | undefined> {
  const res = await axiosClient.get(`/contributions/${id}`);
  return res.data;
}

export async function decideContribution(
  id: string,
  decision: ReviewDecision,
  comment?: string,
): Promise<ReviewContribution> {
  const res = await axiosClient.post(`/contributions/${id}/review`, { decision, comment });
  return res.data;
}

export async function decideRecord(
  contributionId: string,
  recordId: string,
  status: RecordStatus,
): Promise<ReviewContribution> {
  const res = await axiosClient.patch(
    `/contributions/${contributionId}/records/${recordId}`,
    { status },
  );
  return res.data;
}
