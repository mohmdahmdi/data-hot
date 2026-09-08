'use client';

import React, { useState } from 'react';
import { FaSearch } from 'react-icons/fa';
import {
  ContributionStatus,
  ReviewDataset,
  ReviewQueueFilters,
  ReviewSeverity,
} from '@/types/review';

const STATUS_OPTIONS: { label: string; value: ContributionStatus | undefined }[] = [
  { label: 'All', value: undefined },
  { label: 'Pending', value: 'PENDING' },
  { label: 'Approved', value: 'APPROVED' },
  { label: 'Rejected', value: 'REJECTED' },
];

const SEVERITY_OPTIONS: { label: string; value: ReviewSeverity | undefined }[] = [
  { label: 'All', value: undefined },
  { label: 'Critical', value: 'critical' },
  { label: 'High', value: 'high' },
  { label: 'Medium', value: 'medium' },
  { label: 'Low', value: 'low' },
];

const SORT_OPTIONS: { label: string; value: ReviewQueueFilters['sortBy'] }[] = [
  { label: 'Newest first', value: 'newest' },
  { label: 'Oldest first', value: 'oldest' },
  { label: 'Most records', value: 'mostRecords' },
  { label: 'Lowest quality', value: 'lowestQuality' },
];

interface ReviewFiltersProps {
  filters: ReviewQueueFilters;
  onFiltersChange: (filters: ReviewQueueFilters) => void;
  datasets: ReviewDataset[];
  resultsCount?: number;
}

const ReviewFilters = ({
  filters,
  onFiltersChange,
  datasets,
  resultsCount,
}: ReviewFiltersProps) => {
  const [searchInput, setSearchInput] = useState(filters.search ?? '');
  const [syncedSearch, setSyncedSearch] = useState(filters.search);

  if (filters.search !== syncedSearch) {
    setSyncedSearch(filters.search);
    setSearchInput(filters.search ?? '');
  }

  const commitSearch = () => {
    onFiltersChange({ ...filters, search: searchInput.trim() || undefined });
  };

  const chips: { key: string; label: string; onRemove: () => void }[] = [];

  if (filters.search) {
    chips.push({
      key: 'search',
      label: `"${filters.search}"`,
      onRemove: () => {
        setSearchInput('');
        onFiltersChange({ ...filters, search: undefined });
      },
    });
  }
  if (filters.datasetId) {
    const dataset = datasets.find((d) => d.id === filters.datasetId);
    chips.push({
      key: 'dataset',
      label: dataset?.title ?? 'Dataset',
      onRemove: () => onFiltersChange({ ...filters, datasetId: undefined }),
    });
  }
  if (filters.severity) {
    chips.push({
      key: 'severity',
      label: `Severity: ${filters.severity}`,
      onRemove: () => onFiltersChange({ ...filters, severity: undefined }),
    });
  }

  const clearAll = () => {
    setSearchInput('');
    onFiltersChange({});
  };

  return (
    <div className="w-full border-border border bg-surface p-4 shadow-sm">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
        <div className="flex flex-1 overflow-hidden border-border border">
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && commitSearch()}
            placeholder="Search by dataset, contributor, or contribution ID..."
            className="flex-1 px-4 py-3 text-sm outline-none"
          />
          <button
            onClick={commitSearch}
            className="flex items-center gap-2 bg-foreground px-6 text-sm font-medium text-background transition hover:opacity-80"
          >
            <FaSearch size={14} />
            Search
          </button>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-5 text-sm">
        <span className="font-semibold uppercase tracking-wide text-foreground-muted">Filters:</span>

        <div className="flex items-center gap-2">
          <span className="text-foreground-muted">Status</span>
          <div className="flex overflow-hidden border-border border">
            {STATUS_OPTIONS.map((option) => (
              <button
                key={option.label}
                onClick={() => onFiltersChange({ ...filters, status: option.value })}
                className={`border-border border-r px-3 py-1.5 text-xs transition last:border-r-0 ${
                  filters.status === option.value
                    ? 'bg-foreground text-background'
                    : 'bg-surface hover:bg-surface-secondary'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-foreground-muted">Severity</span>
          <div className="flex overflow-hidden border-border border">
            {SEVERITY_OPTIONS.map((option) => (
              <button
                key={option.label}
                onClick={() => onFiltersChange({ ...filters, severity: option.value })}
                className={`border-border border-r px-3 py-1.5 text-xs transition last:border-r-0 ${
                  filters.severity === option.value
                    ? 'bg-foreground text-background'
                    : 'bg-surface hover:bg-surface-secondary'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {datasets.length > 0 && (
          <div className="flex items-center gap-2">
            <span className="text-foreground-muted">Dataset</span>
            <select
              value={filters.datasetId ?? ''}
              onChange={(e) =>
                onFiltersChange({ ...filters, datasetId: e.target.value || undefined })
              }
              className="border-border border px-2 py-1.5 text-xs outline-none"
            >
              <option value="">All</option>
              {datasets.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.title}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      <div className="mt-6 flex flex-col gap-3 border-border border-t pt-4 text-sm text-foreground-muted md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {resultsCount !== undefined && (
            <span>
              Showing <strong>{resultsCount}</strong> results
              {chips.length > 0 ? ' for' : ''}
            </span>
          )}

          {chips.map((chip) => (
            <button
              key={chip.key}
              onClick={chip.onRemove}
              className="border-border border bg-surface-secondary px-2 py-1 text-xs hover:bg-surface-secondary"
            >
              {chip.label} ✕
            </button>
          ))}

          {chips.length > 0 && (
            <button onClick={clearAll} className="text-foreground underline hover:no-underline">
              Clear all
            </button>
          )}
        </div>

        <div className="flex items-center gap-3">
          <span>Sort by:</span>
          <select
            value={filters.sortBy ?? 'newest'}
            onChange={(e) =>
              onFiltersChange({
                ...filters,
                sortBy: e.target.value as ReviewQueueFilters['sortBy'],
              })
            }
            className="border-border border px-2 py-1 text-sm outline-none"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.label} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

export default ReviewFilters;
