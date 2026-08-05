'use client';

import { FaUser } from 'react-icons/fa';
import Skeleton from '@/components/Skeleton';
import EmptyState from '@/components/EmptyState';
import { RoleBadge, StatusBadge } from './UserBadges';
import { AdminUser } from '@/types/admin';
import Link from 'next/link';

const GRID_COLS = 'grid-cols-[1fr_140px_140px_160px_120px]';

function shortDate(iso: string | null) {
  if (!iso) return '—';
  return new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).format(
    new Date(iso),
  );
}

interface UsersTableProps {
  users: AdminUser[];
  isLoading: boolean;
}

const UsersTable = ({ users, isLoading }: UsersTableProps) => {
  return (
    <div className="flex-1 bg-white border border-neutral-200 border-t-0">
      <div
        className={`grid ${GRID_COLS} bg-black text-xs font-semibold uppercase tracking-wide text-white h-12`}
      >
        <div className="flex items-center border-r border-neutral-800 px-5">User</div>
        <div className="flex items-center justify-center border-r border-neutral-800">Role</div>
        <div className="flex items-center justify-center border-r border-neutral-800">Status</div>
        <div className="flex items-center justify-center border-r border-neutral-800">
          Last login
        </div>
        <div className="flex items-center justify-center">Streak</div>
      </div>

      {isLoading && (
        <div className="divide-y divide-neutral-100">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="p-4">
              <Skeleton className="h-8 w-full" />
            </div>
          ))}
        </div>
      )}

      {!isLoading && users.length === 0 && (
        <div className="p-6">
          <EmptyState icon={<FaUser />} title="No users found" description="Try adjusting your filters." />
        </div>
      )}

      {!isLoading && users.length > 0 && (
        <div className="divide-y divide-neutral-100">
          {users.map((user) => (
            <Link
              key={user.id}
              href={`/admin/users/${user.id}`}
              className={`grid ${GRID_COLS} hover:bg-neutral-50 cursor-pointer`}
            >
              <div className="flex flex-col justify-center border-r border-neutral-100 px-5 py-3">
                <span className="truncate text-sm font-medium text-neutral-900">
                  {user.username}
                </span>
                <span className="truncate font-jetbrains text-xs text-neutral-400">
                  {user.email}
                </span>
              </div>
              <div className="flex items-center justify-center border-r border-neutral-100">
                <RoleBadge role={user.role} />
              </div>
              <div className="flex items-center justify-center border-r border-neutral-100">
                <StatusBadge status={user.status} />
              </div>
              <div className="flex items-center justify-center border-r border-neutral-100 font-jetbrains text-xs text-neutral-600">
                {shortDate(user.lastLoginAt)}
              </div>
              <div className="flex items-center justify-center font-jetbrains text-sm text-neutral-700">
                {user.dailyLoginStreak}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default UsersTable;
