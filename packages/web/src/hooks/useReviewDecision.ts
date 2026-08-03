import { useMutation, useQueryClient } from '@tanstack/react-query';
import * as reviewService from '@/services/clientServices/review.client';
import { successMessage, errorMessage } from '@/utils/toasts';
import { RecordStatus, ReviewContribution, ReviewDecision } from '@/types/review';

function patchQueueCaches(
  queryClient: ReturnType<typeof useQueryClient>,
  updated: ReviewContribution,
) {
  queryClient.setQueriesData<ReviewContribution[]>({ queryKey: ['Reviews'] }, (old) =>
    old?.map((c) => (c.id === updated.id ? updated : c)),
  );
}

const DECISION_LABEL: Record<ReviewDecision, string> = {
  approved: 'Contribution approved',
  rejected: 'Contribution rejected',
  changes_requested: 'Changes requested',
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function extractErrorMessage(error: any, fallback: string): string {
  const message = error?.response?.data?.message ?? error?.message ?? fallback;
  return Array.isArray(message) ? message[0] : message;
}

export function useDecideContribution() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      decision,
      comment,
    }: {
      id: string;
      decision: ReviewDecision;
      comment?: string;
    }) => reviewService.decideContribution(id, decision, comment),
    onSuccess: (updated, { decision }) => {
      patchQueueCaches(queryClient, updated);
      successMessage(DECISION_LABEL[decision]);
    },
    onError: (error) => {
      errorMessage(extractErrorMessage(error, 'Failed to record decision'));
    },
  });
}

export function useDecideRecord() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      contributionId,
      recordId,
      status,
    }: {
      contributionId: string;
      recordId: string;
      status: RecordStatus;
    }) => reviewService.decideRecord(contributionId, recordId, status),
    onSuccess: (updated) => {
      patchQueueCaches(queryClient, updated);
      successMessage('Record updated');
    },
    onError: (error) => {
      errorMessage(extractErrorMessage(error, 'Failed to update record'));
    },
  });
}
