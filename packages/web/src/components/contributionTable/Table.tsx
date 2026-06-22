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

function StatusBadge({ status }: { status: DatasetStatus }): React.ReactElement {
  switch (status) {
    case 'Verified':
      return (
        <div className="flex items-center justify-center gap-2 bg-black px-3 py-1.5 text-xs font-medium text-white">
          <FiCheckCircle className="h-3.5 w-3.5" />
          Verified
        </div>
      );

    case 'Pending':
      return (
        <div className="flex items-center justify-center gap-2 border border-neutral-400 bg-white px-3 py-1.5 text-xs font-medium text-neutral-700">
          <FiClock className="h-3.5 w-3.5" />
          Pending
        </div>
      );

    case 'Draft':
      return (
        <div className="flex items-center justify-center gap-2 border border-neutral-400 bg-white px-3 py-1.5 text-xs font-medium text-neutral-700">
          <FiFileText className="h-3.5 w-3.5" />
          Draft
        </div>
      );
  }
}

export default function DatasetTable() {
  return (
    <div className="w-full overflow-hidden bg-white">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-black text-left text-xs font-semibold uppercase tracking-wide text-white">
              <th className="w-14 border-r border-neutral-800 px-4 py-4">
                <input type="checkbox" />
              </th>

              <th className="border-r border-neutral-800 px-5 py-4">Dataset Name</th>

              <th className="w-28 border-r border-neutral-800 px-5 py-4 text-center">Ver</th>

              <th className="w-44 border-r border-neutral-800 px-5 py-4 text-center">Status</th>

              <th className="w-48 border-r border-neutral-800 px-5 py-4 text-center">
                Last Updated
              </th>

              <th className="w-28 border-r border-neutral-800 px-5 py-4 text-center">Rows</th>

              <th className="w-40 px-5 py-4 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {datasets.map((dataset) => (
              <tr key={dataset.id} className="border-b border-gray-100 hover:bg-neutral-50">
                <td className="border-r border-gray-100 px-4 py-5">
                  <input type="checkbox" defaultChecked={dataset.selected} />
                </td>

                <td className="border-r border-gray-100 px-5 py-5">
                  <div className="flex items-start gap-3">
                    <div
                      className={`mt-2 h-2.5 w-2.5 rounded-full ${
                        dataset.status === 'Verified' ? 'bg-black' : 'bg-neutral-400'
                      }`}
                    />

                    <div>
                      <div className="text-base font-medium text-neutral-900">{dataset.name}</div>

                      <div className="mt-1 text-sm font-jetbrains text-gray-400">
                        {dataset.tags.join(' · ')}
                      </div>
                    </div>
                  </div>
                </td>

                <td className="border-r border-gray-100 px-5 py-5">
                  <span className="flex justify-center items-center text-gray-500 px-3 py-1 text-sm">
                    {dataset.version}
                  </span>
                </td>

                <td className="border-r border-gray-100 px-5 py-5">
                  <StatusBadge status={dataset.status} />
                </td>

                <td className="border-r border-gray-100 px-5 py-5 font-mono text-sm text-neutral-700 text-center">
                  {dataset.lastUpdated}
                </td>

                <td className="border-r border-gray-100 px-5 py-5 font-mono text-sm text-neutral-700 text-center">
                  {dataset.rows}
                </td>

                <td className="px-5 py-5 text-gray-500">
                  <div className="flex items-center gap-2">
                    <button className="cursor-pointer p-2 transition hover:text-gray-700">
                      <FiEye className="h-4 w-4" />
                    </button>

                    <button className="cursor-pointer p-2 transition hover:text-gray-700">
                      <FiEdit2 className="h-4 w-4" />
                    </button>

                    <button className="cursor-pointer p-2 transition hover:text-gray-700">
                      <FiMoreHorizontal className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer */}

      <div className="flex items-center justify-between border-t border-gray-100 px-6 py-4">
        <div className="flex items-center gap-3 text-sm text-gray-400 font-jetbrains">
          <span>Showing 10</span>
          <span>Of 12 datasets</span>

          <button className="underline hover:text-black">View all</button>
        </div>

        <div className="flex items-center gap-2">
          <button className="border px-3 py-2 hover:bg-neutral-100">‹</button>

          <button className="bg-black px-4 py-2 text-white">1</button>

          <button className="border px-4 py-2 hover:bg-neutral-100">2</button>

          <button className="border px-3 py-2 hover:bg-neutral-100">›</button>
        </div>
      </div>
    </div>
  );
}
