'use client';

import Skeleton from '@/components/Skeleton';
import EmptyState from '@/components/EmptyState';
import { FaHistory } from 'react-icons/fa';
import { AuditLogEntry } from '@/types/admin';

interface AuditLogTableProps {
  entries: AuditLogEntry[];
  isLoading: boolean;
}

function formatDateTime(iso: string) {
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(iso));
}

const AuditLogTable = ({ entries, isLoading }: AuditLogTableProps) => {
  return (
    <div className="bg-surface border border-border">
      <div className="flex items-center justify-between p-3 border-b border-border bg-surface-secondary h-14">
        <p className="flex text-foreground items-center gap-x-2">
          <span className="w-2 h-2 bg-foreground"></span>
          <span>AUDIT LOG</span>
        </p>
      </div>

      {isLoading && (
        <div className="p-4 space-y-2">
          {[...Array(6)].map((_, i) => (
            <Skeleton key={i} className="h-8 w-full" />
          ))}
        </div>
      )}

      {!isLoading && entries.length === 0 && (
        <div className="p-6">
          <EmptyState icon={<FaHistory />} title="No activity found" description="Try adjusting your filters." />
        </div>
      )}

      {!isLoading && entries.length > 0 && (
        <div className="divide-y divide-border">
          {entries.map((entry) => (
            <div key={entry.id} className="flex items-center justify-between px-5 py-3 gap-x-4">
              <div className="min-w-0">
                <p className="text-sm leading-tight">
                  {entry.title.map((part, i) =>
                    part.code ? (
                      <span key={i} className="font-jetbrains text-foreground-muted">
                        {part.text}
                      </span>
                    ) : (
                      <span key={i}>{part.text}</span>
                    ),
                  )}
                </p>
                <p className="text-[10px] uppercase tracking-wide text-foreground-muted mt-0.5">
                  {entry.type.replace(/_/g, ' ')}
                </p>
              </div>
              <span className="flex-shrink-0 font-jetbrains text-foreground-muted text-xs">
                {formatDateTime(entry.createdAt)}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AuditLogTable;
