'use client';

import React, { useMemo, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { FiCheckCircle, FiClock, FiTrendingDown, FiXCircle } from 'react-icons/fi';
import { PageTitle } from '@/components/PageTitle';
import KpiCard from '@/components/kpi/KpiCard';
import ReviewFilters from '@/components/review/ReviewFilters';
import ReviewQueueTable from '@/components/review/ReviewQueueTable';
import BulkActionBar from '@/components/review/BulkActionBar';
import ReviewDetailPanel from '@/components/review/ReviewDetailPanel';
import { useReviews } from '@/hooks/useReviews';
import { useDecideContribution } from '@/hooks/useReviewDecision';
import { ReviewDataset, ReviewQueueFilters } from '@/types/review';

const ReviewQueuePage = () => {
  const [filters, setFilters] = useState<ReviewQueueFilters>({ sortBy: 'newest' });
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [detailId, setDetailId] = useState<string | null>(null);

  const { Reviews, isLoadingReviews } = useReviews(filters);
  const { Reviews: AllReviews, isLoadingReviews: isLoadingAllReviews } = useReviews();
  const decideContribution = useDecideContribution();

  const hasActiveFilters = Object.entries(filters).some(
    ([key, value]) => key !== 'sortBy' && value !== undefined && value !== '',
  );

  const datasets: ReviewDataset[] = useMemo(() => {
    const map = new Map<string, ReviewDataset>();
    AllReviews?.forEach((c) => map.set(c.dataset.id, c.dataset));
    return Array.from(map.values());
  }, [AllReviews]);

  const pendingCount = AllReviews?.filter((c) => c.status === 'PENDING').length ?? 0;
  const approvedCount = AllReviews?.filter((c) => c.status === 'APPROVED').length ?? 0;
  const rejectedCount = AllReviews?.filter((c) => c.status === 'REJECTED').length ?? 0;
  const allPending = AllReviews?.filter((c) => c.status === 'PENDING') ?? [];
  const avgPendingQuality = allPending.length
    ? Math.round(allPending.reduce((sum, c) => sum + c.qualityScore, 0) / allPending.length)
    : 0;

  const visiblePending = Reviews?.filter((c) => c.status === 'PENDING') ?? [];
  const detailContribution = AllReviews?.find((c) => c.id === detailId) ?? null;

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const toggleSelectAll = () => {
    const selectableIds = visiblePending.map((c) => c.id);
    setSelectedIds((prev) => (selectableIds.every((id) => prev.includes(id)) ? [] : selectableIds));
  };

  const bulkDecide = async (decision: 'approved' | 'rejected') => {
    await Promise.all(selectedIds.map((id) => decideContribution.mutateAsync({ id, decision })));
    setSelectedIds([]);
  };

  return (
    <main className="page-container">
      <header className="flex justify-between items-center">
        <PageTitle
          title="Review Queue"
          subtitle={
            isLoadingAllReviews
              ? 'Approve or reject pending contributions'
              : `Approve or reject pending contributions · ${pendingCount} awaiting review`
          }
        />
      </header>

      <section className="grid grid-cols-4 gap-x-2 mb-4">
        <KpiCard
          title="Pending review"
          subtitle="awaiting a decision"
          icon={
            <span className="bg-foreground w-7 h-7 flex justify-center items-center text-background">
              <FiClock />
            </span>
          }
          value={isLoadingAllReviews ? '—' : String(pendingCount)}
          footer={<p className="text-xs text-foreground-muted">Across {datasets.length} datasets</p>}
        />
        <KpiCard
          title="Approved"
          subtitle="all-time"
          icon={
            <span className="border border-border bg-surface-secondary w-7 h-7 flex justify-center items-center text-foreground-muted">
              <FiCheckCircle />
            </span>
          }
          value={isLoadingAllReviews ? '—' : String(approvedCount)}
          footer={<p className="text-xs text-foreground-muted">Merged into their datasets</p>}
        />
        <KpiCard
          title="Rejected"
          subtitle="all-time"
          icon={
            <span className="border border-border bg-surface-secondary w-7 h-7 flex justify-center items-center text-foreground-muted">
              <FiXCircle />
            </span>
          }
          value={isLoadingAllReviews ? '—' : String(rejectedCount)}
          footer={<p className="text-xs text-foreground-muted">Sent back to contributors</p>}
        />
        <KpiCard
          title="Avg quality"
          subtitle="pending contributions"
          icon={
            <span className="border border-border bg-surface-secondary w-7 h-7 flex justify-center items-center text-foreground-muted">
              <FiTrendingDown />
            </span>
          }
          value={isLoadingAllReviews ? '—' : String(avgPendingQuality)}
          valueSub="/ 100"
          footer={<p className="text-xs text-foreground-muted">Lower scores need closer review</p>}
        />
      </section>

      <ReviewFilters
        filters={filters}
        onFiltersChange={setFilters}
        datasets={datasets}
        resultsCount={Reviews?.length}
      />

      {selectedIds.length > 0 && (
        <div className="mt-3">
          <BulkActionBar
            count={selectedIds.length}
            onApprove={() => bulkDecide('approved')}
            onReject={() => bulkDecide('rejected')}
            onClear={() => setSelectedIds([])}
          />
        </div>
      )}

      <div className="mt-3">
        <ReviewQueueTable
          reviews={Reviews ?? []}
          isLoading={isLoadingReviews}
          selectedIds={selectedIds}
          onToggleSelect={toggleSelect}
          onToggleSelectAll={toggleSelectAll}
          onOpenDetail={setDetailId}
          onQuickDecision={(id, decision) => decideContribution.mutate({ id, decision })}
          hasActiveFilters={hasActiveFilters}
          onClearFilters={() => setFilters({ sortBy: 'newest' })}
        />
      </div>

      <AnimatePresence>
        {detailContribution && (
          <ReviewDetailPanel
            key={detailContribution.id}
            contribution={detailContribution}
            onClose={() => setDetailId(null)}
          />
        )}
      </AnimatePresence>
    </main>
  );
};

export default ReviewQueuePage;
