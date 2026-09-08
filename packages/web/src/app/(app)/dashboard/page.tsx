'use client';

import React from 'react';
import { PageTitle } from '@/components/PageTitle';
import KpiCard from '@/components/kpi/KpiCard';
import { FaArrowRight, FaCodeBranch } from 'react-icons/fa';
import { GoGitMerge } from 'react-icons/go';
import SystemActivity from '@/components/systemActivity/SystemActivity';
import Progress from '@/components/kpi/Progress';
import KeyValue from '@/components/kpi/KeyValue';
import Button from '@/components/Button';
import ContributionTrend from '@/components/contributionChart/ContributionChart';
import DatasetBreakdown from '@/components/datasetBreakdown/DatasetBreakdown';
import ContributionTable from '@/components/contributionTable/contributionTable';
import LevelBadge from '@/components/levels/LevelBadge';
import { useMyKpis } from '@/hooks/useMyKpis';
import { useAuth } from '@/hooks/useAuth';

const Page = () => {
  const { user } = useAuth();
  const { Kpis: kpis, isLoadingKpis } = useMyKpis();

  const countFor = (status: string) =>
    kpis?.activeDatasets.details.find((d) => d.status === status)?.count ?? 0;

  const monthlyGoal = kpis?.contribution.monthlyAnalysis.monthlyGoal ?? 0;
  const monthlyDone = kpis?.contribution.monthlyAnalysis.contributions ?? 0;
  const monthlyPercent = monthlyGoal > 0 ? Math.min(100, Math.round((monthlyDone / monthlyGoal) * 100)) : 0;
  const weeklyTrend = kpis?.contribution.weeklyAnalysis.comparison.difference ?? 0;

  return (
    <main className="page-container">
      <PageTitle title="Contributor Dashboard" subtitle={user ? `@${user.username}` : ''} />

      <section>
        <div className="grid grid-cols-4 gap-x-2">
          <KpiCard
            title="Total Contributions"
            subtitle="all-time"
            icon={
              <span className="border border-border bg-surface-secondary w-7 h-7 flex justify-center items-center text-foreground-muted">
                <FaCodeBranch />
              </span>
            }
            value={isLoadingKpis ? '—' : String(kpis?.contribution.totalContributions ?? 0)}
            footer={
              <Progress
                title={`Monthly goal: ${monthlyGoal}`}
                valuePercent={monthlyPercent}
                trend={weeklyTrend}
                trendTitle="vs last week"
              />
            }
          />
          <KpiCard
            title="Reputation Score"
            subtitle="community standing"
            icon={
              <div className="flex items-center gap-x-2">
                <LevelBadge
                  level={kpis?.reputation.level.level ?? 0}
                  size="xs"
                  showRank={false}
                  animated={false}
                />
                <span className="text-xs text-foreground-muted max-w-20 leading-tight">
                  {kpis?.reputation.level.title ?? 'Loading'}
                </span>
              </div>
            }
            value={isLoadingKpis ? '—' : String(kpis?.reputation.score ?? 0)}
            valueSub="pts"
            footer={
              <Progress
                title={
                  kpis?.reputation.nextLevel
                    ? `To ${kpis.reputation.nextLevel.title}: ${kpis.reputation.nextLevel.minScore}`
                    : 'Max level reached'
                }
                valuePercent={kpis?.reputation.progressToNextLevel ?? 0}
                trend={0}
                trendTitle=""
              />
            }
          />
          <KpiCard
            title="Active Datasets"
            subtitle="live pipelines"
            icon={
              <p className="px-2 border border-border bg-surface-secondary w-fit h-7 flex justify-center items-center text-foreground-muted gap-x-1">
                <span className="h-2 w-2 bg-foreground-muted rounded-full"></span>
                <span>Live</span>
              </p>
            }
            value={isLoadingKpis ? '—' : String(kpis?.activeDatasets.total ?? 0)}
            footer={
              <KeyValue
                fields={[
                  { key: 'Verified', value: countFor('published') },
                  { key: 'Pending Review', value: countFor('under_review') },
                  { key: 'Draft', value: countFor('draft') },
                ]}
              />
            }
          />
          <KpiCard
            title="Review Requests"
            subtitle="awaiting action"
            icon={
              <span className="bg-foreground w-7 h-7 flex justify-center items-center text-background">
                <GoGitMerge />
              </span>
            }
            value={isLoadingKpis ? '—' : String(kpis?.openReviewsCount ?? 0)}
            valueSub="open"
            footer={
              <Button
                className="flex items-center gap-x-2 justify-center w-full mt-4"
                onClick={() => {}}
                href="/contributions"
              >
                <FaArrowRight />
                <p>Review Now</p>
              </Button>
            }
          />
        </div>
      </section>

      <section className="grid grid-cols-4 gap-x-2 mt-4 h-200">
        <ContributionTable />
        <SystemActivity />
      </section>

      <section className="grid grid-cols-3 gap-x-2 mt-4">
        <ContributionTrend />
        <DatasetBreakdown />
      </section>
    </main>
  );
};

export default Page;
