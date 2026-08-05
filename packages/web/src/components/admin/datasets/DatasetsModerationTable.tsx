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
  draft: 'border-neutral-300 text-neutral-600',
  published: 'bg-black text-white border-black',
  archived: 'border-neutral-400 text-neutral-500',
  under_review: 'border-neutral-800 text-neutral-800',
};

function StatusPill({ status }: { status: string }) {
  return (
    <span
      className={`inline-flex items-center border px-2 py-1 text-[10px] uppercase tracking-wide ${
        STATUS_META[status] ?? 'border-neutral-300 text-neutral-600'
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
    <div className="flex-1 bg-white border border-neutral-200 border-t-0">
      <div
        className={`grid ${GRID_COLS} bg-black text-xs font-semibold uppercase tracking-wide text-white h-12`}
      >
        <div className="flex items-center border-r border-neutral-800 px-5">Dataset</div>
        <div className="flex items-center justify-center border-r border-neutral-800">Status</div>
        <div className="flex items-center justify-center border-r border-neutral-800">
          Visibility
        </div>
        <div className="flex items-center justify-center border-r border-neutral-800">Records</div>
        <div className="flex items-center justify-center">Actions</div>
      </div>

      {isLoading && (
        <div className="divide-y divide-neutral-100">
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
        <div className="divide-y divide-neutral-100">
          {datasets.map((dataset) => (
            <div key={dataset.id} className={`grid ${GRID_COLS} hover:bg-neutral-50`}>
              <div className="flex flex-col justify-center border-r border-neutral-100 px-5 py-3">
                <span className="truncate text-sm font-medium text-neutral-900">
                  {dataset.title}
                </span>
                <span className="truncate font-jetbrains text-xs text-neutral-400">
                  {dataset.creator?.username ?? dataset.creatorId}
                </span>
              </div>
              <div className="flex items-center justify-center border-r border-neutral-100">
                <StatusPill status={dataset.status} />
              </div>
              <div className="flex items-center justify-center border-r border-neutral-100 font-jetbrains text-xs text-neutral-600">
                {dataset.visibility}
              </div>
              <div className="flex items-center justify-center border-r border-neutral-100 font-jetbrains text-sm text-neutral-700">
                {dataset.totalRecords}
              </div>
              <div className="flex items-center justify-center gap-1 text-xs">
                <button
                  onClick={() => publishDataset.mutate(dataset.id)}
                  disabled={dataset.status === 'published' || publishDataset.isPending}
                  className="px-2 py-1 border border-neutral-300 hover:border-black disabled:opacity-30"
                >
                  Publish
                </button>
                <button
                  onClick={() => archiveDataset.mutate(dataset.id)}
                  disabled={dataset.status === 'archived' || archiveDataset.isPending}
                  className="px-2 py-1 border border-neutral-300 hover:border-black disabled:opacity-30"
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
                  className="px-2 py-1 border border-neutral-300 hover:border-black disabled:opacity-30"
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
