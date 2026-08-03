import { reviewContributions } from '@/data/reviewMocks';
import {
  ContributionStatus,
  RecordStatus,
  ReviewContribution,
  ReviewDecision,
  ReviewQueueFilters,
} from '@/types/review';

const MOCK_DELAY = 400;
const CURRENT_REVIEWER = { id: 'me', username: 'you' };

const queue: ReviewContribution[] = JSON.parse(JSON.stringify(reviewContributions));

function delay<T>(value: T): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), MOCK_DELAY));
}

function decisionToStatus(decision: ReviewDecision): ContributionStatus {
  if (decision === 'approved') return 'APPROVED';
  if (decision === 'rejected') return 'REJECTED';
  return 'PENDING';
}

export async function getReviewQueue(filters?: ReviewQueueFilters): Promise<ReviewContribution[]> {
  let result = [...queue];

  if (filters?.status) {
    result = result.filter((c) => c.status === filters.status);
  }
  if (filters?.severity) {
    result = result.filter((c) => c.severity === filters.severity);
  }
  if (filters?.datasetId) {
    result = result.filter((c) => c.dataset.id === filters.datasetId);
  }
  if (filters?.search) {
    const q = filters.search.trim().toLowerCase();
    result = result.filter(
      (c) =>
        c.dataset.title.toLowerCase().includes(q) ||
        c.contributor.username.toLowerCase().includes(q) ||
        c.id.toLowerCase().includes(q),
    );
  }

  switch (filters?.sortBy) {
    case 'oldest':
      result.sort((a, b) => (a.submittedAt < b.submittedAt ? -1 : 1));
      break;
    case 'mostRecords':
      result.sort((a, b) => b.totalRecords - a.totalRecords);
      break;
    case 'lowestQuality':
      result.sort((a, b) => a.qualityScore - b.qualityScore);
      break;
    default:
      result.sort((a, b) => (a.submittedAt < b.submittedAt ? 1 : -1));
  }

  return delay(result);
}

export async function getReviewContribution(id: string): Promise<ReviewContribution | undefined> {
  return delay(queue.find((c) => c.id === id));
}

export async function decideContribution(
  id: string,
  decision: ReviewDecision,
  comment?: string,
): Promise<ReviewContribution> {
  const contribution = queue.find((c) => c.id === id);
  if (!contribution) throw new Error(`Contribution ${id} not found`);

  contribution.status = decisionToStatus(decision);
  contribution.reviewComment = comment?.trim() || contribution.reviewComment;
  contribution.reviewedAt = new Date().toISOString();
  contribution.reviewer = CURRENT_REVIEWER;

  if (decision !== 'changes_requested') {
    const recordStatus: RecordStatus = decision === 'approved' ? 'approved' : 'rejected';
    contribution.records = contribution.records.map((r) => ({
      ...r,
      status: r.status === 'pending' ? recordStatus : r.status,
      reviewedAt: r.reviewedAt ?? contribution.reviewedAt,
    }));
  }

  return delay({ ...contribution });
}

export async function decideRecord(
  contributionId: string,
  recordId: string,
  status: RecordStatus,
): Promise<ReviewContribution> {
  const contribution = queue.find((c) => c.id === contributionId);
  if (!contribution) throw new Error(`Contribution ${contributionId} not found`);

  contribution.records = contribution.records.map((r) =>
    r.id === recordId ? { ...r, status, reviewedAt: new Date().toISOString() } : r,
  );

  return delay({ ...contribution });
}
