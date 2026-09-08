'use client';

import { FaDatabase } from 'react-icons/fa';
import Skeleton from '@/components/Skeleton';
import EmptyState from '@/components/EmptyState';
import { ApiDataset } from '@/types/datasets';
import {
  useArchiveDataset,
  useDeleteDataset,
  usePublishDataset,
} from '@/hooks/admin/useDatasetModeration';

const GRID_COLS = 'grid-cols-[1fr_120px_120px_100px_220px]';

const STATUS_META: Record<string, string> = {
  draft: 'border-border text-foreground-muted',
  published: 'bg-foreground text-background border-foreground',
  archived: 'border-border text-foreground-muted',
  under_review: 'border-foreground text-foreground',
};

function StatusPill({ status }: { status: string }) {
  return (
    <span
      className={`inline-flex items-center border px-2 py-1 text-[10px] uppercase tracking-wide ${
        STATUS_META[status] ?? 'border-border text-foreground-muted'
      }`}
    >
      {status.replace('_', ' ')}
    </span>
  );
}

interface DatasetsModerationTableProps {
  datasets: ApiDataset[];
  isLoading: boolean;
}

const DatasetsModerationTable = ({ datasets, isLoading }: DatasetsModerationTableProps) => {
  const publishDataset = usePublishDataset();
  const archiveDataset = useArchiveDataset();
  const deleteDataset = useDeleteDataset();

  return (
    <div className="flex-1 bg-surface border border-border border-t-0">
      <div
        className={`grid ${GRID_COLS} bg-foreground text-xs font-semibold uppercase tracking-wide text-background h-12`}
      >
        <div className="flex items-center border-r border-background/20 px-5">Dataset</div>
        <div className="flex items-center justify-center border-r border-background/20">Status</div>
        <div className="flex items-center justify-center border-r border-background/20">
          Visibility
        </div>
        <div className="flex items-center justify-center border-r border-background/20">Records</div>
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

      {!isLoading && datasets.length === 0 && (
        <div className="p-6">
          <EmptyState icon={<FaDatabase />} title="No datasets found" />
        </div>
      )}

      {!isLoading && datasets.length > 0 && (
        <div className="divide-y divide-border">
          {datasets.map((dataset) => (
            <div key={dataset.id} className={`grid ${GRID_COLS} hover:bg-surface-secondary`}>
              <div className="flex flex-col justify-center border-r border-border px-5 py-3">
                <span className="truncate text-sm font-medium text-foreground">
                  {dataset.title}
                </span>
                <span className="truncate font-jetbrains text-xs text-foreground-muted">
                  {dataset.creator?.username ?? dataset.creatorId}
                </span>
              </div>
              <div className="flex items-center justify-center border-r border-border">
                <StatusPill status={dataset.status} />
              </div>
              <div className="flex items-center justify-center border-r border-border font-jetbrains text-xs text-foreground-muted">
                {dataset.visibility}
              </div>
              <div className="flex items-center justify-center border-r border-border font-jetbrains text-sm text-foreground">
                {dataset.totalRecords}
              </div>
              <div className="flex items-center justify-center gap-1 text-xs">
                <button
                  onClick={() => publishDataset.mutate(dataset.id)}
                  disabled={dataset.status === 'published' || publishDataset.isPending}
                  className="px-2 py-1 border border-border hover:border-foreground disabled:opacity-30"
                >
                  Publish
                </button>
                <button
                  onClick={() => archiveDataset.mutate(dataset.id)}
                  disabled={dataset.status === 'archived' || archiveDataset.isPending}
                  className="px-2 py-1 border border-border hover:border-foreground disabled:opacity-30"
                >
                  Archive
                </button>
                <button
                  onClick={() => {
                    if (confirm(`Delete dataset "${dataset.title}"? This cannot be undone.`)) {
                      deleteDataset.mutate(dataset.id);
                    }
                  }}
                  disabled={deleteDataset.isPending}
                  className="px-2 py-1 border border-border hover:border-foreground disabled:opacity-30"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DatasetsModerationTable;
