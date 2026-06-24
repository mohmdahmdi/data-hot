'use client';

import {
  FiEye,
  FiEdit2,
  FiMoreHorizontal,
  FiCheckCircle,
  FiClock,
  FiFileText,
} from 'react-icons/fi';

type DatasetStatus = 'Verified' | 'Pending' | 'Draft';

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

function StatusBadge({ status }: { status: DatasetStatus }) {
  switch (status) {
    case 'Verified':
      return (
        <div className="flex items-center gap-2 bg-black px-3 py-1.5 text-xs font-medium text-white">
          <FiCheckCircle className="h-3.5 w-3.5" />
          Verified
        </div>
      );

    case 'Pending':
      return (
        <div className="flex items-center gap-2 border border-neutral-300 px-3 py-1.5 text-xs text-neutral-700">
          <FiClock className="h-3.5 w-3.5" />
          Pending
        </div>
      );

    case 'Draft':
      return (
        <div className="flex items-center gap-2 border border-neutral-300 px-3 py-1.5 text-xs text-neutral-700">
          <FiFileText className="h-3.5 w-3.5" />
          Draft
        </div>
      );
  }
}

export default function Table() {
  return (
    <div className="flex-1 bg-white">
      <div className="grid grid-cols-[56px_1fr_100px_170px_150px_100px_120px] bg-black text-xs font-semibold uppercase tracking-wide text-white h-12">
        <div className="flex items-center border-r border-neutral-800 px-4">
          <input type="checkbox" />
        </div>

        <div className="flex items-center border-r border-neutral-800 px-5">Dataset Name</div>

        <div className="flex items-center justify-center border-r border-neutral-800">Ver</div>

        <div className="flex items-center justify-center border-r border-neutral-800">Status</div>

        <div className="flex items-center justify-center border-r border-neutral-800">
          Last Updated
        </div>

        <div className="flex items-center justify-center border-r border-neutral-800">Rows</div>

        <div className="flex items-center justify-center">Actions</div>
      </div>

      <div className="h-155 overflow-y-auto">
        <div className="grid h-full grid-rows-7 divide-y divide-neutral-100">
          {datasets.map((dataset) => (
            <div
              key={dataset.id}
              className="grid grid-cols-[56px_1fr_100px_170px_150px_100px_120px] hover:bg-neutral-50"
            >
              <div className="flex items-center border-r border-neutral-100 px-4">
                <input type="checkbox" defaultChecked={dataset.selected} />
              </div>

              <div className="flex items-center gap-3 border-r border-neutral-100 px-5 py-4">
                <div
                  className={`h-2.5 w-2.5 ${
                    dataset.status === 'Verified' ? 'bg-black' : 'bg-neutral-400'
                  }`}
                />

                <div className="min-w-0">
                  <div className="truncate text-sm font-medium text-neutral-900">
                    {dataset.name}
                  </div>

                  <div className="mt-1 truncate font-jetbrains text-xs text-neutral-400">
                    {dataset.tags.join(' · ')}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center border-r border-neutral-100 text-sm text-neutral-500">
                {dataset.version} 
              </div>

              <div className="flex items-center justify-center border-r border-neutral-100">
                <StatusBadge status={dataset.status} />
              </div>

              <div className="flex items-center justify-center border-r border-neutral-100 font-mono text-sm text-neutral-700">
                {dataset.lastUpdated}
              </div>

              <div className="flex items-center justify-center border-r border-neutral-100 font-mono text-sm text-neutral-700">
                {dataset.rows}
              </div>

              <div className="flex items-center justify-center gap-2 text-neutral-500">
                <button className="p-2 hover:text-black">
                  <FiEye />
                </button>

                <button className="p-2 hover:text-black">
                  <FiEdit2 />
                </button>

                <button className="p-2 hover:text-black">
                  <FiMoreHorizontal />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-neutral-100 px-6 py-4 h-19">
        <div className="flex items-center gap-3 text-sm text-neutral-400">
          <span>Showing 10</span>
          <span>of 12 datasets</span>

          <button className="underline hover:text-black">View all</button>
        </div>

        <div className="flex items-center gap-2">
          <button className="border border-neutral-200 px-3 py-2 hover:bg-neutral-100">‹</button>

          <button className="bg-black px-4 py-2 text-white">1</button>

          <button className="border border-neutral-200 px-4 py-2 hover:bg-neutral-100">2</button>

          <button className="border border-neutral-200 px-3 py-2 hover:bg-neutral-100">›</button>
        </div>
      </div>
    </div>
  );
}
