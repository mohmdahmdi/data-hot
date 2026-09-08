'use client';

import { DatasetStatus } from '@/types/datasets';
import { StatusBadge } from '@/components/contributionTable/statusBadge';
import { FiEye, FiEdit2, FiMoreHorizontal } from 'react-icons/fi';

interface Dataset {
  id: string;
  name: string;
  tags: string[];
  version: string;
  status: DatasetStatus;
  lastUpdated: string;
  rows: string;
  selected?: boolean;
}

const datasets: Dataset[] = [
  {
    id: '1',
    name: 'alpha_transactions_2026',
    tags: ['finance', 'transactions'],
    version: 'v7',
    status: 'Verified',
    lastUpdated: '2026-01-12',
    rows: '4.2M',
    selected: true,
  },
  {
    id: '2',
    name: 'ml_feature_store_prod',
    tags: ['ml', 'features', 'production'],
    version: 'v3',
    status: 'Pending',
    lastUpdated: '2026-01-15',
    rows: '820K',
  },
  {
    id: '3',
    name: 'weather_patterns_global',
    tags: ['climate', 'geospatial'],
    version: 'v12',
    status: 'Verified',
    lastUpdated: '2026-01-10',
    rows: '18.7M',
  },
  {
    id: '4',
    name: 'user_behavior_stream_v1',
    tags: ['product', 'events', 'streaming'],
    version: 'v1',
    status: 'Draft',
    lastUpdated: '2026-01-14',
    rows: '—',
  },
  {
    id: '5',
    name: 'supply_chain_logistics_q4',
    tags: ['logistics', 'operations'],
    version: 'v5',
    status: 'Verified',
    lastUpdated: '2026-01-08',
    rows: '6.1M',
  },
  {
    id: '6',
    name: 'biomedical_trials_2025',
    tags: ['healthcare', 'research', 'PII'],
    version: 'v2',
    status: 'Pending',
    lastUpdated: '2026-01-13',
    rows: '290K',
  },
  {
    id: '7',
    name: 'satellite_imagery_index',
    tags: ['geospatial', 'satellite'],
    version: 'v9',
    status: 'Verified',
    lastUpdated: '2026-01-09',
    rows: '1.3M',
  },
];

export default function Table() {
  return (
    <div className="flex-1 bg-surface">
      <div className="grid grid-cols-[56px_1fr_100px_170px_150px_100px_120px] bg-foreground text-xs font-semibold uppercase tracking-wide text-background h-12">
        <div className="flex items-center border-r border-background/20 px-4">
          <input type="checkbox" />
        </div>

        <div className="flex items-center border-r border-background/20 px-5">Dataset Name</div>

        <div className="flex items-center justify-center border-r border-background/20">Ver</div>

        <div className="flex items-center justify-center border-r border-background/20">Status</div>

        <div className="flex items-center justify-center border-r border-background/20">
          Last Updated
        </div>

        <div className="flex items-center justify-center border-r border-background/20">Rows</div>

        <div className="flex items-center justify-center">Actions</div>
      </div>

      <div className="h-155 overflow-y-auto">
        <div className="grid h-full grid-rows-7 divide-y divide-border">
          {datasets.map((dataset) => (
            <div
              key={dataset.id}
              className="grid grid-cols-[56px_1fr_100px_170px_150px_100px_120px] hover:bg-surface-secondary"
            >
              <div className="flex items-center border-r border-border px-4">
                <input type="checkbox" defaultChecked={dataset.selected} />
              </div>

              <div className="flex items-center gap-3 border-r border-border px-5 py-4">
                <div
                  className={`h-2.5 w-2.5 ${
                    dataset.status === 'Verified' ? 'bg-foreground' : 'bg-neutral-400'
                  }`}
                />

                <div className="min-w-0">
                  <div className="truncate text-sm font-medium text-foreground">
                    {dataset.name}
                  </div>

                  <div className="mt-1 truncate font-jetbrains text-xs text-foreground-muted">
                    {dataset.tags.join(' · ')}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center border-r border-border text-sm text-foreground-muted">
                {dataset.version}
              </div>

              <div className="flex items-center justify-center border-r border-border">
                <StatusBadge status={dataset.status} />
              </div>

              <div className="flex items-center justify-center border-r border-border font-jetbrains text-sm text-foreground">
                {dataset.lastUpdated}
              </div>

              <div className="flex items-center justify-center border-r border-border font-jetbrains text-sm text-foreground">
                {dataset.rows}
              </div>

              <div className="flex items-center justify-center gap-2 text-foreground-muted">
                <button className="p-2 hover:text-foreground">
                  <FiEye />
                </button>

                <button className="p-2 hover:text-foreground">
                  <FiEdit2 />
                </button>

                <button className="p-2 hover:text-foreground">
                  <FiMoreHorizontal />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-border px-6 py-4 h-19">
        <div className="flex items-center gap-3 text-sm text-foreground-muted">
          <span>Showing 10</span>
          <span>of 12 datasets</span>

          <button className="underline hover:text-foreground">View all</button>
        </div>

        <div className="flex items-center gap-2">
          <button className="border border-border px-3 py-2 hover:bg-surface-secondary">‹</button>

          <button className="bg-foreground px-4 py-2 text-background">1</button>

          <button className="border border-border px-4 py-2 hover:bg-surface-secondary">2</button>

          <button className="border border-border px-3 py-2 hover:bg-surface-secondary">›</button>
        </div>
      </div>
    </div>
  );
}
