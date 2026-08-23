'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { PageTitle } from '@/components/PageTitle';
import Button from '@/components/Button';
import { SingleSelect } from '@/components/SingleSelect';
import { RoleBadge, StatusBadge } from '@/components/admin/users/UserBadges';
import { useAdminUser } from '@/hooks/admin/useAdminUsers';
import { useDeleteAdminUser, useUpdateAdminUser } from '@/hooks/admin/useUpdateAdminUser';
import { AdminUser, AdminUserRole, AdminUserStatus } from '@/types/admin';
import { useAuth } from '@/hooks/useAuth';
import { useBreadcrumb } from '@/components/topBar/BreadcrumbContext';

const ROLE_OPTIONS = [
  { value: 'user', label: 'User' },
  { value: 'admin', label: 'Admin' },
];

const STATUS_OPTIONS = [
  { value: 'active', label: 'Active' },
  { value: 'suspended', label: 'Suspended' },
  { value: 'banned', label: 'Banned' },
];

const UserDetailForm = ({ adminUser, isSelf }: { adminUser: AdminUser; isSelf: boolean }) => {
  const router = useRouter();
  const updateUser = useUpdateAdminUser();
  const deleteUser = useDeleteAdminUser();
  useBreadcrumb(adminUser.username);

  const [role, setRole] = useState<AdminUserRole>(adminUser.role);
  const [status, setStatus] = useState<AdminUserStatus>(adminUser.status);

  const isDirty = role !== adminUser.role || status !== adminUser.status;

  return (
    <main className="page-container max-w-xl">
      <PageTitle title={adminUser.username} subtitle={adminUser.email} />

      <section className="flex items-center gap-x-2 mb-6">
        <RoleBadge role={adminUser.role} />
        <StatusBadge status={adminUser.status} />
      </section>

      {isSelf && (
        <p className="mb-4 text-xs text-foreground-muted border border-border bg-surface-secondary p-3">
          You cannot change your own role or status from this panel.
        </p>
      )}

      <section className="flex items-end gap-x-3 mb-6">
        <SingleSelect
          label="Role"
          options={ROLE_OPTIONS}
          value={role}
          onChange={(value) => setRole(value as AdminUserRole)}
          disabled={isSelf}
        />
        <SingleSelect
          label="Status"
          options={STATUS_OPTIONS}
          value={status}
          onChange={(value) => setStatus(value as AdminUserStatus)}
          disabled={isSelf}
        />
        <Button
          style="primary"
          disabled={!isDirty || isSelf || updateUser.isPending}
          onClick={() => updateUser.mutate({ id: adminUser.id, payload: { role, status } })}
        >
          Save changes
        </Button>
      </section>

      <section className="border-t border-border pt-4">
        <p className="text-xs text-foreground-muted mb-2">
          Joined {new Intl.DateTimeFormat('en-GB').format(new Date(adminUser.createdAt))}
        </p>
        <Button
          style="secondary-outlined"
          disabled={isSelf || deleteUser.isPending}
          onClick={() => {
            deleteUser.mutate(adminUser.id, {
              onSuccess: () => router.push('/admin/users'),
            });
          }}
        >
          Delete user
        </Button>
      </section>
    </main>
  );
};

const Page = () => {
  const params = useParams<{ id: string }>();
  const { user: currentUser } = useAuth();
  const { AdminUser: adminUser, isLoadingAdminUser } = useAdminUser(params.id);

  if (isLoadingAdminUser || !adminUser) {
    return (
      <main className="page-container">
        <PageTitle title="User" subtitle="Loading..." />
      </main>
    );
  }

  return (
    <UserDetailForm
      key={adminUser.id}
      adminUser={adminUser}
      isSelf={currentUser?.id === params.id}
    />
  );
};

export default Page;
