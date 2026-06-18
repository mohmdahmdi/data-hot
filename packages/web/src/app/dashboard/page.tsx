import React from 'react';
import { PageTitle } from '../../components/PageTitle';
import KpiCard from '../../components/kpi/KpiCard';

const Page = () => {
  return (
    <main className="container">
      <PageTitle
        title="Contributor Dashboard"
        subtitle="@m.ahmadi · Contributor Level 4 · Last login: 2026-01-15 09:41 UTC"
      />

      <section>
        <div className="flex gap-x-2">
          <KpiCard
            title="Total Contributions"
            subtitle="all-time"
            icon={<></>}
            value="1,284"
            footer={<></>}
          />
          <KpiCard
            title="Reputation Score"
            subtitle="community standing"
            icon={<></>}
            value="1,284"
            footer={<></>}
          />
          <KpiCard
            title="Active Datasets"
            subtitle="live pipelines"
            icon={<></>}
            value="1,284"
            footer={<></>}
          />
          <KpiCard
            title="Review Requests"
            subtitle="awaiting action"
            icon={<></>}
            value="1,284"
            footer={<></>}
          />
        </div>
      </section>
    </main>
  );
};

export default Page;
