import { DatasetStatus } from '@/types/datasets';
import { FiCheckCircle, FiClock, FiFileText } from 'react-icons/fi';

export function StatusBadge({ status }: { status: DatasetStatus }) {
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
