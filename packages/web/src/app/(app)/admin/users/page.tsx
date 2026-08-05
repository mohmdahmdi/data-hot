'use client';

import { useState } from 'react';
import { PageTitle } from '@/components/PageTitle';
import { SingleSelect } from '@/components/SingleSelect';
import TextInput from '@/components/TextInput';
import UsersTable from '@/components/admin/users/UsersTable';
import { useAdminUsers } from '@/hooks/admin/useAdminUsers';
import { AdminUserFilters } from '@/types/admin';

const ROLE_OPTIONS = [
  { value: '', label: 'All roles' },
  { value: 'user', label: 'User' },
  { value: 'admin', label: 'Admin' },
];

const STATUS_OPTIONS = [
  { value: '', label: 'All statuses' },
  { value: 'active', label: 'Active' },
  { value: 'suspended', label: 'Suspended' },
  { value: 'banned', label: 'Banned' },
];

const Page = () => {
  const [filters, setFilters] = useState<AdminUserFilters>({ limit: 50, offset: 0 });
  const { AdminUsers, isLoadingAdminUsers } = useAdminUsers(filters);

  return (
    <main className="page-container">
      <PageTitle
        title="Users"
        subtitle={
          isLoadingAdminUsers
            ? 'Manage platform users'
            : `Manage platform users · ${AdminUsers?.total ?? 0} total`
        }
      />

      <section className="flex items-end gap-x-3 mb-4">
        <TextInput
          label="Search"
          value={filters.search ?? ''}
          onChange={(e) => setFilters((prev) => ({ ...prev, search: e.target.value || undefined }))}
          placeholder="Search by username..."
        />
        <SingleSelect
          label="Role"
          options={ROLE_OPTIONS}
          value={filters.role ?? ''}
          onChange={(value) =>
            setFilters((prev) => ({ ...prev, role: (value || undefined) as AdminUserFilters['role'] }))
          }
        />
        <SingleSelect
          label="Status"
          options={STATUS_OPTIONS}
          value={filters.status ?? ''}
          onChange={(value) =>
            setFilters((prev) => ({
              ...prev,
              status: (value || undefined) as AdminUserFilters['status'],
            }))
          }
        />
      </section>

      <UsersTable users={AdminUsers?.data ?? []} isLoading={isLoadingAdminUsers} />
    </main>
  );
};

export default Page;
