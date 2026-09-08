'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { FiCheck, FiSearch, FiX, FiXCircle } from 'react-icons/fi';
import Button from '@/components/Button';
import { Panel, avatarSvg } from '@/components/decorative/decorative';
import { StatusBadge, SeverityTag } from './ReviewStatusBadge';
import ReviewRecordRow from './ReviewRecordRow';
import { useDecideContribution, useDecideRecord } from '@/hooks/useReviewDecision';
import { ReviewContribution } from '@/types/review';

function formatDateTime(iso: string) {
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(new Date(iso));
}

interface ReviewDetailPanelProps {
  contribution: ReviewContribution;
  onClose: () => void;
}

const ReviewDetailPanel = ({ contribution, onClose }: ReviewDetailPanelProps) => {
  const [recordSearch, setRecordSearch] = useState('');
  const [selectedRecordIds, setSelectedRecordIds] = useState<string[]>([]);
  const [comment, setComment] = useState('');

  const decideContribution = useDecideContribution();
  const decideRecord = useDecideRecord();

  const isResolved = contribution.status !== 'PENDING';

  const hashCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    contribution.records.forEach((r) => {
      counts[r.recordHash] = (counts[r.recordHash] ?? 0) + 1;
    });
    return counts;
  }, [contribution.records]);

  const filteredRecords = useMemo(() => {
    const q = recordSearch.trim().toLowerCase();
    if (!q) return contribution.records;
    return contribution.records.filter((r) =>
      JSON.stringify(r.recordData).toLowerCase().includes(q),
    );
  }, [contribution.records, recordSearch]);

  const flaggedPendingIds = contribution.records
    .filter(
      (r) =>
        r.status === 'pending' && (r.validationErrors.length > 0 || hashCounts[r.recordHash] > 1),
    )
    .map((r) => r.id);
  const cleanPendingIds = contribution.records
    .filter(
      (r) =>
        r.status === 'pending' && r.validationErrors.length === 0 && hashCounts[r.recordHash] === 1,
    )
    .map((r) => r.id);

  const toggleRecordSelect = (id: string) => {
    setSelectedRecordIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const bulkDecideRecords = async (status: 'approved' | 'rejected') => {
    await Promise.all(
      selectedRecordIds.map((recordId) =>
        decideRecord.mutateAsync({ contributionId: contribution.id, recordId, status }),
      ),
    );
    setSelectedRecordIds([]);
  };

  return (
    <>
      <motion.div
        className="fixed inset-0 z-40 bg-foreground/30"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <motion.div
        className="fixed right-0 top-0 z-50 flex h-screen w-full max-w-xl flex-col border-l border-border bg-surface shadow-xl"
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'tween', duration: 0.25, ease: 'easeOut' }}
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className="h-9 w-9 flex-shrink-0 overflow-hidden border border-border bg-surface-secondary [&>svg]:h-full [&>svg]:w-full"
              dangerouslySetInnerHTML={{ __html: avatarSvg(contribution.contributor.username) }}
            />
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-foreground">
                {contribution.dataset.title}
              </p>
              <p className="truncate text-xs text-foreground-muted">
                {contribution.contributor.username} · {contribution.id}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-foreground-muted hover:text-foreground">
            <FiX size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          <Panel title="SUBMISSION SUMMARY" action={<StatusBadge status={contribution.status} />}>
            <div className="grid grid-cols-2 gap-y-3 text-xs">
              <div>
                <p className="text-foreground-muted">Records</p>
                <p className="font-jetbrains text-sm text-foreground">
                  {contribution.totalRecords}
                </p>
              </div>
              <div>
                <p className="text-foreground-muted">Quality score</p>
                <p className="font-jetbrains text-sm text-foreground">
                  {contribution.qualityScore}/100
                </p>
              </div>
              <div>
                <p className="text-foreground-muted">Severity</p>
                <SeverityTag severity={contribution.severity} />
              </div>
              <div>
                <p className="text-foreground-muted">Submitted via</p>
                <p className="text-foreground">{contribution.submittedVia}</p>
              </div>
              <div>
                <p className="text-foreground-muted">Submitted</p>
                <p className="font-jetbrains text-foreground">
                  {formatDateTime(contribution.submittedAt)}
                </p>
              </div>
              {contribution.reviewedAt && (
                <div>
                  <p className="text-foreground-muted">Reviewed</p>
                  <p className="font-jetbrains text-foreground">
                    {formatDateTime(contribution.reviewedAt)}
                  </p>
                </div>
              )}
            </div>
            {contribution.reviewComment && (
              <p className="mt-3 border-t border-border pt-3 text-xs text-foreground-muted">
                “{contribution.reviewComment}”
                {contribution.reviewer && (
                  <span className="text-foreground-muted"> — {contribution.reviewer.username}</span>
                )}
              </p>
            )}
          </Panel>

          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2">
              <p className="text-[10px] uppercase tracking-widest text-foreground-muted">
                Records ({filteredRecords.length}/{contribution.records.length})
              </p>
              {!isResolved && (
                <div className="flex items-center gap-3 text-[11px]">
                  <button
                    onClick={() => setSelectedRecordIds(flaggedPendingIds)}
                    disabled={flaggedPendingIds.length === 0}
                    className="underline text-foreground-muted hover:text-foreground disabled:opacity-30 disabled:no-underline"
                  >
                    Select all flagged ({flaggedPendingIds.length})
                  </button>
                  <button
                    onClick={() => setSelectedRecordIds(cleanPendingIds)}
                    disabled={cleanPendingIds.length === 0}
                    className="underline text-foreground-muted hover:text-foreground disabled:opacity-30 disabled:no-underline"
                  >
                    Select all clean ({cleanPendingIds.length})
                  </button>
                </div>
              )}
            </div>

            <div className="relative mb-2">
              <FiSearch className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[11px] text-foreground-muted" />
              <input
                value={recordSearch}
                onChange={(e) => setRecordSearch(e.target.value)}
                placeholder="Search record values..."
                className="w-full border border-border pl-7 pr-2 py-1.5 text-xs placeholder:text-foreground-muted focus:outline-none focus:border-foreground transition-colors"
              />
            </div>

            {selectedRecordIds.length > 0 && (
              <div className="mb-2 flex items-center justify-between border border-border bg-surface-secondary px-3 py-2 text-xs">
                <span>{selectedRecordIds.length} record(s) selected</span>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => bulkDecideRecords('approved')}
                    className="flex items-center gap-1 text-foreground hover:text-foreground"
                  >
                    <FiCheck /> Approve
                  </button>
                  <button
                    onClick={() => bulkDecideRecords('rejected')}
                    className="flex items-center gap-1 text-foreground hover:text-foreground"
                  >
                    <FiX /> Reject
                  </button>
                  <button
                    onClick={() => setSelectedRecordIds([])}
                    className="text-foreground-muted underline hover:text-foreground"
                  >
                    Clear
                  </button>
                </div>
              </div>
            )}

            <div className="space-y-2">
              {filteredRecords.map((record) => (
                <ReviewRecordRow
                  key={record.id}
                  record={record}
                  selected={selectedRecordIds.includes(record.id)}
                  onToggleSelect={() => toggleRecordSelect(record.id)}
                  isDuplicate={hashCounts[record.recordHash] > 1}
                  onDecide={(status) =>
                    decideRecord.mutate({
                      contributionId: contribution.id,
                      recordId: record.id,
                      status,
                    })
                  }
                  disabled={isResolved}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-border px-5 py-4 space-y-3">
          {isResolved ? (
            <p className="text-xs text-foreground-muted">
              This contribution was already <strong>{contribution.status.toLowerCase()}</strong>.
              Reopen it from the backend once a correction workflow exists.
            </p>
          ) : (
            <>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Add a review comment (optional for approve, recommended for reject/request changes)..."
                rows={2}
                className="w-full resize-none border border-border px-3 py-2 text-xs placeholder:text-foreground-muted focus:outline-none focus:border-foreground"
              />
              <div className="flex items-center gap-2">
                <Button
                  onClick={() =>
                    decideContribution.mutate({
                      id: contribution.id,
                      decision: 'approved',
                      comment,
                    })
                  }
                  style="primary"
                  className="flex-1"
                >
                  <FiCheck />
                  Approve
                </Button>
                <Button
                  onClick={() =>
                    decideContribution.mutate({
                      id: contribution.id,
                      decision: 'changes_requested',
                      comment,
                    })
                  }
                  style="secondary-outlined"
                  className="flex-1"
                >
                  Request changes
                </Button>
                <Button
                  onClick={() =>
                    decideContribution.mutate({
                      id: contribution.id,
                      decision: 'rejected',
                      comment,
                    })
                  }
                  style="secondary-outlined"
                  className="flex-1"
                >
                  <FiXCircle />
                  Reject
                </Button>
              </div>
            </>
          )}
        </div>
      </motion.div>
    </>
  );
};

export default ReviewDetailPanel;
