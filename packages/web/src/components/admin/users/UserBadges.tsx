import { AdminUserRole, AdminUserStatus } from '@/types/admin';

export function RoleBadge({ role }: { role: AdminUserRole }) {
  if (role === 'admin') {
    return (
      <span className="inline-flex items-center bg-black px-2 py-1 text-[10px] font-medium uppercase tracking-wide text-white">
        Admin
      </span>
    );
  }
  return (
    <span className="inline-flex items-center border border-neutral-300 px-2 py-1 text-[10px] uppercase tracking-wide text-neutral-600">
      User
    </span>
  );
}

const STATUS_META: Record<AdminUserStatus, { className: string; label: string }> = {
  active: { className: 'text-neutral-700 border-neutral-300', label: 'Active' },
  suspended: { className: 'text-neutral-800 border-neutral-800', label: 'Suspended' },
  banned: { className: 'text-white bg-black border-black', label: 'Banned' },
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
