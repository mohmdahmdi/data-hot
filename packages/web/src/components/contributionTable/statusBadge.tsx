import { DatasetStatus } from '@/types/datasets';
import { FiArchive, FiCheckCircle, FiClock, FiFileText } from 'react-icons/fi';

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

    case 'Archived':
      return (
        <div className="flex items-center gap-2 border border-neutral-300 px-3 py-1.5 text-xs text-neutral-500">
          <FiArchive className="h-3.5 w-3.5" />
          Archived
        </div>
      );
  }
}

export function mapDatasetStatus(status: string): DatasetStatus {
  switch (status) {
    case 'published':
      return 'Verified';
    case 'under_review':
      return 'Pending';
    case 'archived':
      return 'Archived';
    default:
      return 'Draft';
  }
}
