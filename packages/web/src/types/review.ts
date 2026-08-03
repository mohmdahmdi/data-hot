export type ContributionStatus = 'PENDING' | 'APPROVED' | 'REJECTED';

export type ReviewDecision = 'approved' | 'rejected' | 'changes_requested';

export type ReviewSeverity = 'critical' | 'high' | 'medium' | 'low';

export type RecordStatus = 'pending' | 'approved' | 'rejected';

export type ReviewRecord = {
  id: string;
  recordData: Record<string, unknown>;
  recordHash: string;
  status: RecordStatus;
  validationErrors: string[];
  reviewedAt: string | null;
};

export type ReviewContributor = {
  id: string;
  username: string;
};

export type ReviewDataset = {
  id: string;
  title: string;
};

export type ReviewContribution = {
  id: string;
  dataset: ReviewDataset;
  contributor: ReviewContributor;
  reviewer: ReviewContributor | null;
  totalRecords: number;
  status: ContributionStatus;
  reviewComment: string | null;
  qualityScore: number;
  severity: ReviewSeverity;
  submittedVia: 'form' | 'csv' | 'api';
  submittedAt: string;
  reviewedAt: string | null;
  records: ReviewRecord[];
};

export type ReviewQueueFilters = {
  status?: ContributionStatus;
  severity?: ReviewSeverity;
  datasetId?: string;
  search?: string;
  sortBy?: 'newest' | 'oldest' | 'mostRecords' | 'lowestQuality';
};
