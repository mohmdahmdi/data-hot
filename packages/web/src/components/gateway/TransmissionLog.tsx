'use client';

import { FaCheck, FaExternalLinkAlt, FaTimes } from 'react-icons/fa';
import { IncomingDataItem } from '@/types/forms';
import { formatDate } from '@/utils/formatDate';
import EmptyState from '@/components/EmptyState';

const STATUS_META: Record<IncomingDataItem['status'], { label: string; dot: string }> = {
  PENDING: { label: 'Awaiting review', dot: 'bg-neutral-400' },
  APPROVED: { label: 'Approved', dot: 'bg-black' },
  REJECTED: { label: 'Rejected', dot: 'bg-neutral-300 border border-neutral-400' },
};

const TransmissionLog = ({
  items,
  onApprove,
  onReject,
  isDeciding,
}: {
  items: IncomingDataItem[];
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
  isDeciding: boolean;
}) => {
  if (items.length === 0) {
    return (
      <EmptyState
        title="All quiet out here"
        description="Submissions from your forms will show up here as they come in."
      />
    );
  }

  return (
    <div className="border border-gray-300 bg-white">
      {items.map((item, i) => {
        const meta = STATUS_META[item.status];
        return (
          <div
            key={item.id}
            className={`flex items-center gap-4 px-4 py-3 text-xs ${i > 0 ? 'border-t border-gray-100' : ''}`}
          >
            <span
              className={`h-2 w-2 flex-shrink-0 rounded-full ${meta.dot} ${item.status === 'PENDING' ? 'animate-pulse' : ''}`}
            />

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                <span className="font-jetbrains text-gray-900">{item.dataset.title}</span>
                <span className="text-gray-300">·</span>
                <span className="font-jetbrains text-gray-500">{item.contributor.username}</span>
                {item.channel && (
                  <span className="border border-gray-300 px-2 py-0.5 text-[10px] text-gray-500">
                    {item.channel}
                  </span>
                )}
              </div>
              <p className="mt-0.5 text-[10px] text-gray-400">
                {item.form?.name ?? 'form'} · {item.totalRecords} record
                {item.totalRecords === 1 ? '' : 's'} · {formatDate(item.submittedAt)}
              </p>
            </div>

            <span className="flex-shrink-0 text-[10px] uppercase tracking-wide text-gray-500">
              {meta.label}
            </span>

            <div className="flex flex-shrink-0 items-center gap-1.5">
              {item.status === 'PENDING' && (
                <>
                  <button
                    onClick={() => onApprove(item.id)}
                    disabled={isDeciding}
                    title="Approve"
                    className="flex h-7 w-7 items-center justify-center bg-black text-white hover:bg-neutral-800 disabled:opacity-40"
                  >
                    <FaCheck size={10} />
                  </button>
                  <button
                    onClick={() => onReject(item.id)}
                    disabled={isDeciding}
                    title="Reject"
                    className="flex h-7 w-7 items-center justify-center border border-gray-300 text-gray-500 hover:border-black hover:text-black disabled:opacity-40"
                  >
                    <FaTimes size={10} />
                  </button>
                </>
              )}
              <a
                href={`/review?datasetId=${item.dataset.id}`}
                title="Open in review"
                className="flex h-7 w-7 items-center justify-center border border-gray-300 text-gray-400 hover:border-black hover:text-black"
              >
                <FaExternalLinkAlt size={9} />
              </a>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default TransmissionLog;
