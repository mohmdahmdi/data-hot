'use client';

import { FaDatabase, FaInbox, FaLayerGroup } from 'react-icons/fa';
import { PageTitle } from '@/components/PageTitle';
import StatOrb from '@/components/gateway/StatOrb';
import ChannelConstellation from '@/components/gateway/ChannelConstellation';
import TransmissionLog from '@/components/gateway/TransmissionLog';
import Skeleton from '@/components/Skeleton';
import { useIncomingDataOverview } from '@/hooks/useIncomingData';
import { useDecideContribution } from '@/hooks/useReviewDecision';

const Page = () => {
  const { Overview: overview, isLoadingOverview } = useIncomingDataOverview();
  const decide = useDecideContribution();

  const pendingCount = overview?.byStatus.find((s) => s.status === 'PENDING')?.count ?? 0;
  const approvedCount = overview?.byStatus.find((s) => s.status === 'APPROVED')?.count ?? 0;

  return (
    <section className="page-container">
      <PageTitle
        title="Data Gateway"
        subtitle="Every submission flowing in from your public forms and community links"
      />

      {isLoadingOverview ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-24 w-full" />
          ))}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
            <StatOrb
              label="Transmissions"
              value={overview?.totalSubmissions ?? 0}
              icon={<FaInbox />}
            />
            <StatOrb
              label="Records collected"
              value={overview?.totalRecords ?? 0}
              icon={<FaDatabase />}
            />
            <StatOrb label="Awaiting review" value={pendingCount} icon={<FaLayerGroup />} />
            <StatOrb label="Approved" value={approvedCount} icon={<FaDatabase />} />
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.3fr]">
            <div>
              <p className="mb-3 text-[10px] tracking-[3px] text-foreground-muted">
                ■ CHANNELS REACHING THIS DATA
              </p>
              <ChannelConstellation channels={overview?.byChannel ?? []} />
            </div>

            <div>
              <p className="mb-3 text-[10px] tracking-[3px] text-foreground-muted">
                ■ INCOMING TRANSMISSIONS
              </p>
              <TransmissionLog
                items={overview?.recent ?? []}
                isDeciding={decide.isPending}
                onApprove={(id) => decide.mutate({ id, decision: 'approved' })}
                onReject={(id) => decide.mutate({ id, decision: 'rejected' })}
              />
            </div>
          </div>
        </>
      )}
    </section>
  );
};

export default Page;
