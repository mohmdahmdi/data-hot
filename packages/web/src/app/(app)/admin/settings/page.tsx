'use client';

import { useState } from 'react';
import { PageTitle } from '@/components/PageTitle';
import KpiCard from '@/components/kpi/KpiCard';
import { SingleSelect } from '@/components/SingleSelect';
import AuditLogTable from '@/components/admin/settings/AuditLogTable';
import AllowedInputTypesTable from '@/components/admin/settings/AllowedInputTypesTable';
import { useStorageStats } from '@/hooks/admin/useStorageStats';
import { useAuditLog } from '@/hooks/admin/useAuditLog';
import { useAllowedInputTypes } from '@/hooks/admin/useAllowedInputTypes';
import { formatBytes } from '@/utils/formatBytes';
import { FaBoxes, FaDatabase, FaHdd } from 'react-icons/fa';

const ACTIVITY_TYPE_OPTIONS = [
  { value: '', label: 'All types' },
  { value: 'SECURITY', label: 'Security' },
  { value: 'PIPELINE_SYNC', label: 'Pipeline sync' },
  { value: 'VERSION_BUMP', label: 'Version bump' },
  { value: 'VALIDATION_PASSED', label: 'Validation passed' },
  { value: 'TAG_UPDATE', label: 'Tag update' },
  { value: 'MILESTONE_REACHED', label: 'Milestone reached' },
  { value: 'WARNING', label: 'Warning' },
  { value: 'EXPORT_COMPLETED', label: 'Export completed' },
  { value: 'REVIEW_REQUEST', label: 'Review request' },
  { value: 'USER_JOIN', label: 'User join' },
  { value: 'DATA_INGESTED', label: 'Data ingested' },
  { value: 'CONTRIBUTION_APPROVED', label: 'Contribution approved' },
  { value: 'CONTRIBUTION_REJECTED', label: 'Contribution rejected' },
];

const Page = () => {
  const [type, setType] = useState<string>('');

  const { StorageStats: storageStats, isLoadingStorageStats } = useStorageStats();
  const { AuditLog: auditLog, isLoadingAuditLog } = useAuditLog({
    type: type || undefined,
    limit: 50,
  });
  const { AllowedInputTypes: allowedInputTypes, isLoadingAllowedInputTypes } =
    useAllowedInputTypes();

  return (
    <main className="page-container">
      <PageTitle title="Settings" subtitle="Platform storage, activity log, and input type reference" />

      <section className="grid grid-cols-3 gap-x-2 mb-6">
        <KpiCard
          title="Storage used"
          subtitle="across all versions"
          icon={
            <span className="bg-foreground w-7 h-7 flex justify-center items-center text-background">
              <FaHdd />
            </span>
          }
          value={isLoadingStorageStats ? '—' : formatBytes(storageStats?.totalSizeBytes)}
          footer={
            <p className="text-xs text-foreground-muted">{storageStats?.versionCount ?? 0} versions stored</p>
          }
        />
        <KpiCard
          title="Datasets"
          subtitle="tracked by storage"
          icon={
            <span className="border border-border bg-surface-secondary w-7 h-7 flex justify-center items-center text-foreground-muted">
              <FaDatabase />
            </span>
          }
          value={isLoadingStorageStats ? '—' : String(storageStats?.totalDatasets ?? 0)}
          footer={<p className="text-xs text-foreground-muted">Includes all statuses</p>}
        />
        <KpiCard
          title="Input types"
          subtitle="defined mappings"
          icon={
            <span className="border border-border bg-surface-secondary w-7 h-7 flex justify-center items-center text-foreground-muted">
              <FaBoxes />
            </span>
          }
          value={isLoadingAllowedInputTypes ? '—' : String(allowedInputTypes?.length ?? 0)}
          footer={<p className="text-xs text-foreground-muted">Data types with allowed inputs</p>}
        />
      </section>

      <section className="mb-3 flex items-end gap-x-3">
        <SingleSelect
          label="Activity type"
          options={ACTIVITY_TYPE_OPTIONS}
          value={type}
          onChange={setType}
        />
      </section>

      <section className="mb-6">
        <AuditLogTable entries={auditLog?.data ?? []} isLoading={isLoadingAuditLog} />
      </section>

      <section>
        <AllowedInputTypesTable
          entries={allowedInputTypes ?? []}
          isLoading={isLoadingAllowedInputTypes}
        />
      </section>
    </main>
  );
};

export default Page;
