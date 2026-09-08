import { AdminUserRole, AdminUserStatus } from '@/types/admin';

export function RoleBadge({ role }: { role: AdminUserRole }) {
  if (role === 'admin') {
    return (
      <span className="inline-flex items-center bg-foreground px-2 py-1 text-[10px] font-medium uppercase tracking-wide text-background">
        Admin
      </span>
    );
  }
  return (
    <span className="inline-flex items-center border border-border px-2 py-1 text-[10px] uppercase tracking-wide text-foreground-muted">
      User
    </span>
  );
}

const STATUS_META: Record<AdminUserStatus, { className: string; label: string }> = {
  active: { className: 'text-foreground border-border', label: 'Active' },
  suspended: { className: 'text-foreground border-foreground', label: 'Suspended' },
  banned: { className: 'text-background bg-foreground border-foreground', label: 'Banned' },
};

export function StatusBadge({ status }: { status: AdminUserStatus }) {
  const meta = STATUS_META[status];
  return (
    <span
      className={`inline-flex items-center border px-2 py-1 text-[10px] uppercase tracking-wide ${meta.className}`}
    >
      {meta.label}
    </span>
  );
}
