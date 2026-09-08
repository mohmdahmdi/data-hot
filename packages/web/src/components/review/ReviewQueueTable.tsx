'use client';

import { FiCheck, FiEye, FiX } from 'react-icons/fi';
import { FaDatabase } from 'react-icons/fa';
import Skeleton from '@/components/Skeleton';
import EmptyState from '@/components/EmptyState';
import Button from '@/components/Button';
import { avatarSvg } from '@/components/decorative/decorative';
import { StatusBadge, SeverityTag } from './ReviewStatusBadge';
import { ReviewContribution } from '@/types/review';

const GRID_COLS = 'grid-cols-[48px_1fr_90px_90px_150px_140px_120px_120px]';

function shortDate(iso: string) {
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(iso));
}

function issueCount(contribution: ReviewContribution) {
  return contribution.records.filter((r) => r.validationErrors.length > 0).length;
}

interface ReviewQueueTableProps {
  reviews: ReviewContribution[];
  isLoading: boolean;
  selectedIds: string[];
  onToggleSelect: (id: string) => void;
  onToggleSelectAll: () => void;
  onOpenDetail: (id: string) => void;
  onQuickDecision: (id: string, decision: 'approved' | 'rejected') => void;
  hasActiveFilters: boolean;
  onClearFilters: () => void;
}

const ReviewQueueTable = ({
  reviews,
  isLoading,
  selectedIds,
  onToggleSelect,
  onToggleSelectAll,
  onOpenDetail,
  onQuickDecision,
  hasActiveFilters,
  onClearFilters,
}: ReviewQueueTableProps) => {
  const selectablePending = reviews.filter((r) => r.status === 'PENDING');
  const allSelected =
    selectablePending.length > 0 && selectablePending.every((r) => selectedIds.includes(r.id));

  return (
    <div className="flex-1 bg-surface border border-border border-t-0">
      <div
        className={`grid ${GRID_COLS} bg-foreground text-xs font-semibold uppercase tracking-wide text-background h-12`}
      >
        <div className="flex items-center justify-center border-r border-background/20">
          <input
            type="checkbox"
            checked={allSelected}
            onChange={onToggleSelectAll}
            disabled={selectablePending.length === 0}
          />
        </div>
        <div className="flex items-center border-r border-background/20 px-5">Contribution</div>
        <div className="flex items-center justify-center border-r border-background/20">Records</div>
        <div className="flex items-center justify-center border-r border-background/20">Quality</div>
        <div className="flex items-center justify-center border-r border-background/20">Severity</div>
        <div className="flex items-center justify-center border-r border-background/20">Status</div>
        <div className="flex items-center justify-center border-r border-background/20">
          Submitted
        </div>
        <div className="flex items-center justify-center">Actions</div>
      </div>

      {isLoading && (
        <div className="divide-y divide-border">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="p-4">
              <Skeleton className="h-8 w-full" />
            </div>
          ))}
        </div>
      )}

      {!isLoading && reviews.length === 0 && (
        <div className="p-6">
          <EmptyState
            icon={<FaDatabase />}
            title={hasActiveFilters ? 'No matching contributions' : 'Review queue is empty'}
            description={
              hasActiveFilters
                ? 'Try adjusting or clearing your filters.'
                : 'Nothing pending review right now.'
            }
            action={
              hasActiveFilters ? (
                <Button onClick={onClearFilters} style="secondary-outlined" className="mt-2">
                  Clear filters
                </Button>
              ) : undefined
            }
          />
        </div>
      )}

      {!isLoading && reviews.length > 0 && (
        <div className="divide-y divide-border">
          {reviews.map((contribution) => {
            const isPending = contribution.status === 'PENDING';
            const issues = issueCount(contribution);
            return (
              <div
                key={contribution.id}
                className={`grid ${GRID_COLS} hover:bg-surface-secondary cursor-pointer`}
                onClick={() => onOpenDetail(contribution.id)}
              >
                <div
                  className="flex items-center justify-center border-r border-border"
                  onClick={(e) => e.stopPropagation()}
                >
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(contribution.id)}
                    disabled={!isPending}
                    onChange={() => onToggleSelect(contribution.id)}
                  />
                </div>

                <div className="flex items-center gap-3 border-r border-border px-5 py-3">
                  <div
                    className="h-8 w-8 flex-shrink-0 overflow-hidden border border-border bg-surface-secondary [&>svg]:h-full [&>svg]:w-full"
                    dangerouslySetInnerHTML={{
                      __html: avatarSvg(contribution.contributor.username),
                    }}
                  />
                  <div className="min-w-0">
                    <div className="truncate text-sm font-medium text-foreground">
                      {contribution.dataset.title}
                    </div>
                    <div className="mt-0.5 truncate font-jetbrains text-xs text-foreground-muted">
                      {contribution.contributor.username} · {contribution.submittedVia}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-center border-r border-border font-jetbrains text-sm text-foreground">
                  {contribution.totalRecords}
                </div>

                <div className="flex items-center justify-center border-r border-border font-jetbrains text-sm text-foreground">
                  {contribution.qualityScore}
                </div>

                <div className="flex flex-col items-center justify-center gap-1 border-r border-border px-2 py-2">
                  <SeverityTag severity={contribution.severity} />
                  {issues > 0 && (
                    <span className="text-[10px] text-foreground-muted">
                      {issues} flagged row{issues === 1 ? '' : 's'}
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-center border-r border-border">
                  <StatusBadge status={contribution.status} />
                </div>

                <div className="flex items-center justify-center border-r border-border font-jetbrains text-xs text-foreground-muted">
                  {shortDate(contribution.submittedAt)}
                </div>

                <div
                  className="flex items-center justify-center gap-1 text-foreground-muted"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    onClick={() => onOpenDetail(contribution.id)}
                    title="View changes"
                    className="p-2 hover:text-foreground"
                  >
                    <FiEye />
                  </button>
                  <button
                    onClick={() => onQuickDecision(contribution.id, 'approved')}
                    disabled={!isPending}
                    title="Quick approve"
                    className="p-2 hover:text-foreground disabled:opacity-25"
                  >
                    <FiCheck />
                  </button>
                  <button
                    onClick={() => onQuickDecision(contribution.id, 'rejected')}
                    disabled={!isPending}
                    title="Quick reject"
                    className="p-2 hover:text-foreground disabled:opacity-25"
                  >
                    <FiX />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {!isLoading && reviews.length > 0 && (
        <div className="flex items-center justify-between border-t border-border px-6 py-3 text-sm text-foreground-muted">
          <span>
            Showing {reviews.length} contribution{reviews.length === 1 ? '' : 's'}
          </span>
        </div>
      )}
    </div>
  );
};

export default ReviewQueueTable;
