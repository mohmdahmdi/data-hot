import { FiCheckCircle, FiClock, FiXCircle } from 'react-icons/fi';
import { FaExclamationTriangle } from 'react-icons/fa';
import { RiAlarmWarningFill, RiInformationFill } from 'react-icons/ri';
import { ContributionStatus, RecordStatus, ReviewSeverity } from '@/types/review';

export function StatusBadge({ status }: { status: ContributionStatus }) {
  switch (status) {
    case 'APPROVED':
      return (
        <div className="flex items-center gap-2 bg-foreground px-3 py-1.5 text-xs font-medium text-background">
          <FiCheckCircle className="h-3.5 w-3.5" />
          Approved
        </div>
      );
    case 'REJECTED':
      return (
        <div className="flex items-center gap-2 border border-foreground-muted px-3 py-1.5 text-xs text-foreground">
          <FiXCircle className="h-3.5 w-3.5" />
          Rejected
        </div>
      );
    case 'PENDING':
    default:
      return (
        <div className="flex items-center gap-2 border border-border px-3 py-1.5 text-xs text-foreground">
          <FiClock className="h-3.5 w-3.5" />
          Pending
        </div>
      );
  }
}

const SEVERITY_META: Record<
  ReviewSeverity,
  { icon: React.ReactNode; className: string; label: string }
> = {
  critical: { icon: <RiAlarmWarningFill />, className: 'text-foreground border-foreground font-semibold', label: 'Critical' },
  high: { icon: <FaExclamationTriangle />, className: 'text-foreground border-neutral-800', label: 'High' },
  medium: { icon: <RiInformationFill />, className: 'text-foreground-muted border-border', label: 'Medium' },
  low: { icon: <FiCheckCircle />, className: 'text-foreground-muted border-border', label: 'Low' },
};

export function SeverityTag({ severity }: { severity: ReviewSeverity }) {
  const meta = SEVERITY_META[severity];
  return (
    <span
      className={`inline-flex items-center gap-1 border px-1.5 py-0.5 text-[10px] uppercase tracking-wide ${meta.className}`}
    >
      {meta.icon}
      {meta.label}
    </span>
  );
}

const RECORD_STATUS_META: Record<RecordStatus, { className: string; label: string }> = {
  pending: { className: 'bg-neutral-400', label: 'Pending' },
  approved: { className: 'bg-foreground', label: 'Approved' },
  rejected: { className: 'bg-neutral-300 border border-border', label: 'Rejected' },
};

export function RecordStatusDot({ status }: { status: RecordStatus }) {
  const meta = RECORD_STATUS_META[status];
  return (
    <span className="flex items-center gap-1.5 text-xs text-foreground-muted">
      <span className={`h-2 w-2 flex-shrink-0 ${meta.className}`} />
      {meta.label}
    </span>
  );
}
