'use client';

import React from 'react';
import { PageTitle } from '../../components/PageTitle';
import KpiCard from '../../components/kpi/KpiCard';
import { FaArrowRight, FaCodeBranch } from 'react-icons/fa';
import { FaStar } from 'react-icons/fa';
import { GoGitMerge } from 'react-icons/go';
import SystemActivity from '../../components/systemActivity/SystemActivity';
import Progress from '@/components/kpi/Progress';
import KeyValue from '@/components/kpi/KeyValue';
import Button from '@/components/Button';
import ContributionTable from '../../components/contributionTable/ContributionTable';
import ContributionTrend from '@/components/contributionChart/ContributionChart';
import DatasetBreakdown from '../../components/datasetBreakdown/DatasetBreakdown';

const Page = () => {
  return (
    <main className="page-container">
      <PageTitle
        title="Contributor Dashboard"
        subtitle="@m.ahmadi · Contributor Level 4 · Last login: 2026-01-15 09:41 UTC"
      />

      <section>
        <div className="grid grid-cols-4 gap-x-2">
          <KpiCard
            title="Total Contributions"
            subtitle="all-time"
            icon={
              <span className="border border-neutral-100 bg-gray-50 w-7 h-7 flex justify-center items-center text-gray-500">
                <FaCodeBranch />
              </span>
            }
            value="1,284"
            footer={
              <Progress
                title={'Monthly target: 1,500'}
                valuePercent={84}
                trend={-32}
                trendTitle="this week"
              />
            }
          />
          <KpiCard
            title="Reputation Score"
            subtitle="community standing"
            icon={
              <p className="px-2 bg-gray-600 w-fit h-7 flex justify-center items-center text-white gap-x-1">
                <FaStar />
                <span>Level 4</span>
              </p>
            }
            value="8.4"
            valueSub="pts"
            footer={
              <Progress
                title={'To Level 5: 10,000'}
                valuePercent={43}
                trend={434}
                trendTitle="pts this month"
              />
            }
          />
          <KpiCard
            title="Active Datasets"
            subtitle="live pipelines"
            icon={
              <p className="px-2 border border-neutral-100 bg-gray-50 w-fit h-7 flex justify-center items-center text-gray-500 gap-x-1">
                <span className="h-2 w-2 bg-gray-500 rounded-full"></span>
                <span>Live</span>
              </p>
            }
            value="12"
            footer={
              <KeyValue
                fields={[
                  { key: 'Verified', value: 8 },
                  { key: 'Pending Review', value: 3 },
                  { key: 'Draft', value: 1 },
                ]}
              />
            }
          />
          <KpiCard
            title="Review Requests"
            subtitle="awaiting action"
            icon={
              <span className="bg-black w-7 h-7 flex justify-center items-center text-white">
                <GoGitMerge />
              </span>
            }
            value="3"
            valueSub="open"
            footer={
              <>
                <KeyValue
                  fields={[
                    { key: 'High priority', value: 1 },
                    { key: 'Normal', value: 2 },
                  ]}
                />
                <Button
                  className="flex items-center gap-x-2 justify-center w-full mt-4"
                  onClick={() => {}}
                >
                  <FaArrowRight />
                  <p>Review Now</p>
                </Button>
              </>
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
