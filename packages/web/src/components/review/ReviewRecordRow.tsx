import { FiCheck, FiCopy, FiX } from 'react-icons/fi';
import { RecordStatusDot } from './ReviewStatusBadge';
import { ReviewRecord } from '@/types/review';

function formatCell(value: unknown): string {
  if (value === null || value === undefined || value === '') return '—';
  if (typeof value === 'boolean') return value ? 'true' : 'false';
  if (typeof value === 'number') return value.toLocaleString();
  return String(value);
}

interface ReviewRecordRowProps {
  record: ReviewRecord;
  selected: boolean;
  onToggleSelect: () => void;
  isDuplicate: boolean;
  onDecide: (status: 'approved' | 'rejected') => void;
  disabled?: boolean;
}

const ReviewRecordRow = ({
  record,
  selected,
  onToggleSelect,
  isDuplicate,
  onDecide,
  disabled,
}: ReviewRecordRowProps) => {
  const entries = Object.entries(record.recordData).slice(0, 5);
  const hasIssues = record.validationErrors.length > 0 || isDuplicate;
  const isResolved = record.status !== 'pending';

  return (
    <div
      className={`border px-3 py-3 transition-colors ${
        hasIssues ? 'border-neutral-400 bg-neutral-50' : 'border-neutral-200 bg-white'
      }`}
    >
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          checked={selected}
          onChange={onToggleSelect}
          disabled={disabled || isResolved}
          className="mt-1"
        />

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-jetbrains text-xs text-neutral-700">
            {entries.map(([key, value]) => (
              <span key={key} className="truncate">
                <span className="text-neutral-400">{key}:</span> {formatCell(value)}
              </span>
            ))}
          </div>

          {(record.validationErrors.length > 0 || isDuplicate) && (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {isDuplicate && (
                <span className="inline-flex items-center gap-1 border border-neutral-400 px-1.5 py-0.5 text-[10px] uppercase tracking-wide text-neutral-700">
                  <FiCopy className="h-3 w-3" />
                  Possible duplicate
                </span>
              )}
              {record.validationErrors.map((err, i) => (
                <span
                  key={i}
                  className="inline-flex items-center border border-neutral-300 px-1.5 py-0.5 text-[10px] text-neutral-600"
                >
                  {err}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-shrink-0 items-center gap-2">
          <RecordStatusDot status={record.status} />
          {!isResolved && (
            <>
              <button
                onClick={() => onDecide('approved')}
                disabled={disabled}
                title="Approve record"
                className="p-1.5 text-neutral-500 hover:text-black disabled:opacity-30"
              >
                <FiCheck />
              </button>
              <button
                onClick={() => onDecide('rejected')}
                disabled={disabled}
                title="Reject record"
                className="p-1.5 text-neutral-500 hover:text-black disabled:opacity-30"
              >
                <FiX />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReviewRecordRow;
