'use client';

import { PageTitle } from '@/components/PageTitle';
import KpiCard from '@/components/kpi/KpiCard';
import KeyValue from '@/components/kpi/KeyValue';
import { FaDatabase, FaUsers } from 'react-icons/fa';
import { GoGitMerge } from 'react-icons/go';
import { useAdminOverview } from '@/hooks/admin/useAdminOverview';

const Page = () => {
  const { Overview: overview, isLoadingOverview } = useAdminOverview();

  const countFor = (details: { status: string; count: number }[] | undefined, status: string) =>
    details?.find((d) => d.status === status)?.count ?? 0;

  return (
    <main className="page-container">
      <PageTitle title="Admin Overview" subtitle="Platform-wide status at a glance" />

      <section className="grid grid-cols-3 gap-x-2">
        <KpiCard
          title="Users"
          subtitle="registered accounts"
          icon={
            <span className="bg-black w-7 h-7 flex justify-center items-center text-white">
              <FaUsers />
            </span>
          }
          value={isLoadingOverview ? '—' : String(overview?.users.total ?? 0)}
          footer={
            <KeyValue
              fields={[
                { key: 'Admins', value: overview?.users.admins ?? 0 },
                { key: 'Suspended', value: overview?.users.suspended ?? 0 },
                { key: 'Banned', value: overview?.users.banned ?? 0 },
              ]}
            />
          }
        />
        <KpiCard
          title="Datasets"
          subtitle="across all statuses"
          icon={
            <span className="border border-neutral-100 bg-gray-50 w-7 h-7 flex justify-center items-center text-gray-500">
              <FaDatabase />
            </span>
          }
          value={isLoadingOverview ? '—' : String(overview?.datasets.total ?? 0)}
          footer={
            <KeyValue
              fields={[
                { key: 'Published', value: countFor(overview?.datasets.details, 'published') },
                { key: 'Draft', value: countFor(overview?.datasets.details, 'draft') },
                { key: 'Archived', value: countFor(overview?.datasets.details, 'archived') },
              ]}
            />
          }
        />
        <KpiCard
          title="Contributions"
          subtitle="submitted records"
          icon={
            <span className="border border-neutral-100 bg-gray-50 w-7 h-7 flex justify-center items-center text-gray-500">
              <GoGitMerge />
            </span>
          }
          value={isLoadingOverview ? '—' : String(overview?.contributions.total ?? 0)}
          footer={
            <KeyValue
              fields={[
                { key: 'Pending', value: countFor(overview?.contributions.details, 'PENDING') },
                { key: 'Approved', value: countFor(overview?.contributions.details, 'APPROVED') },
                { key: 'Rejected', value: countFor(overview?.contributions.details, 'REJECTED') },
              ]}
            />
          }
        />
      </section>

      <section className="mt-6 bg-white border border-neutral-200">
        <div className="flex items-center justify-between p-3 border-b border-neutral-100 bg-gray-100 h-14">
          <p className="flex text-black items-center gap-x-2">
            <span className="w-2 h-2 bg-black"></span>
            <span>RECENT ACTIVITY</span>
          </p>
        </div>
        <div className="divide-y divide-neutral-100">
          {(overview?.recentActivity ?? []).map((activity) => (
            <div key={activity.id} className="flex items-center px-5 py-3 gap-x-2">
              <p className="text-sm leading-tight">
                {activity.title.map((part, i) =>
                  part.code ? (
                    <span key={i} className="font-jetbrains text-neutral-500">
                      {part.text}
                    </span>
                  ) : (
                    <span key={i}>{part.text}</span>
                  ),
                )}
              </p>
              <span className="ml-auto font-jetbrains text-neutral-300 text-xs">
                {new Date(activity.createdAt).toLocaleString()}
              </span>
            </div>
          ))}
          {!isLoadingOverview && (overview?.recentActivity.length ?? 0) === 0 && (
            <p className="p-6 text-sm text-neutral-400">No recent activity.</p>
          )}
        </div>
      </section>
    </main>
  );
};

export default Page;
