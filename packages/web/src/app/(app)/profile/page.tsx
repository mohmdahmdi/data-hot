'use client';

import React, { useMemo, useState } from 'react';
import { StatusBadge } from '@/components/contributionTable/statusBadge';
import Button from '@/components/Button';
import { FaCodeFork } from 'react-icons/fa6';
import {
  FaMapMarkerAlt,
  FaLink,
  FaGithub,
  FaCalendarAlt,
  FaUserFriends,
  FaDatabase,
  FaStar,
  FaFire,
  FaTrophy,
  FaSearch,
  FaBolt,
  FaShieldAlt,
  FaLeaf,
  FaBoxOpen,
  FaTable,
  FaGlobeAmericas,
  FaEllipsisH,
  FaCommentDots,
  FaUserPlus,
  FaLock,
  FaPlus,
} from 'react-icons/fa';
import { Style, Avatar } from '@dicebear/core';
import definition from '@dicebear/styles/notionists.json' with { type: 'json' };
import { DatasetStatus } from '@/types/datasets';
import LevelBadge from '@/components/levels/LevelBadge';
import { getLevelInfo, LEVELS } from '@/data/levels';
import { useMyDatasets } from '@/hooks/useMyDatasets';
import DatasetCard from '@/components/DatasetCard';
import Skeleton from '@/components/Skeleton';
import EmptyState from '@/components/EmptyState';

// Demo profile page (not yet wired to real user data) — pinned to a representative level
// so the reputation panel below can show off the real badge artwork.
const PROFILE_LEVEL = 6;

const style = new Style(definition);
const avatar = new Avatar(style, {
  seed: 'sfsdf',
  backgroundColor: '#f3f4f6',
});
const svg = avatar.toString();

type TabKey = 'overview' | 'datasets' | 'reviews' | 'followers';

const TABS: { key: TabKey; label: string; icon: React.ReactNode; count?: string }[] = [
  { key: 'overview', label: 'Overview', icon: <FaGlobeAmericas /> },
  { key: 'datasets', label: 'Datasets', icon: <FaDatabase />, count: '128' },
  { key: 'reviews', label: 'Reviews', icon: <FaSearch />, count: '2.4k' },
  { key: 'followers', label: 'Followers', icon: <FaUserFriends />, count: '1.3k' },
];

const REPUTATION_STATS: { label: string; value: string }[] = [
  { label: 'Datasets', value: '128' },
  { label: 'Reviews', value: '2,400' },
  { label: 'Stars Received', value: '14,200' },
  { label: 'Global Rank', value: '#47' },
];

type Achievement = {
  key: string;
  title: string;
  icon: React.ReactNode;
  unlocked: boolean;
  date?: string;
};

const ACHIEVEMENTS: Achievement[] = [
  {
    key: 'guardian',
    title: 'Data Guardian',
    icon: <FaShieldAlt />,
    unlocked: true,
    date: '2026-02-01',
  },
  { key: 'seed', title: 'Seed Planter', icon: <FaLeaf />, unlocked: true, date: '2026-03-15' },
  { key: 'eye', title: 'Polished Lens', icon: <FaSearch />, unlocked: true, date: '2026-04-22' },
  { key: 'speed', title: 'Speed Demon', icon: <FaBolt />, unlocked: true, date: '2026-06-07' },
  { key: 'pipeline', title: 'Pipeline Pro', icon: <FaBoxOpen />, unlocked: false },
  { key: 'schema', title: 'Schema Sage', icon: <FaTable />, unlocked: false },
  { key: 'collector', title: 'Star Collector', icon: <FaStar />, unlocked: false },
  { key: 'reach', title: 'Global Reach', icon: <FaGlobeAmericas />, unlocked: false },
];

const STAT_CARDS: { label: string; value: string; icon: React.ReactNode }[] = [
  { label: 'Datasets Contributed', value: '128', icon: <FaDatabase /> },
  { label: 'Code Reviews', value: '2.4k', icon: <FaSearch /> },
  { label: 'Stars Received', value: '14.2k', icon: <FaStar /> },
];

const POPULAR_DATASETS: {
  name: string;
  status: DatasetStatus;
  role?: string;
  description: string;
  stars: string;
  forks: string;
  size: string;
  version: string;
}[] = [
  {
    name: 'global_hospital_records',
    status: 'Verified',
    role: 'Lead Maintainer',
    description: 'Longitudinal patient records · 68 countries · 48.2M rows',
    stars: '847',
    forks: '219',
    size: '31.4 GB',
    version: 'v14',
  },
  {
    name: 'clinical_nlp_corpus_v2',
    status: 'Verified',
    description: 'Anonymized clinical notes corpus · nlp-ready · 12.4m documents',
    stars: '512',
    forks: '104',
    size: '18.7 GB',
    version: 'v7',
  },
  {
    name: 'ehr_icd10_mappings_2026',
    status: 'Pending',
    description: 'ICD-10 to ICD-11-CM mapping tables · updated Q1 2026 · 840k records',
    stars: '341',
    forks: '67',
    size: '2.1 GB',
    version: 'v3',
  },
];

// Deterministic pseudo-random contribution grid (26 weeks x 7 days)
const CONTRIBUTION_WEEKS = 26;
const CONTRIBUTION_DAYS = 7;
const MONTH_LABELS = ['Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'];

function seededLevel(week: number, day: number): number {
  const x = Math.sin(week * 12.9898 + day * 78.233) * 43758.5453;
  const frac = x - Math.floor(x);
  return Math.floor(frac * 5); // 0-4
}

const LEVEL_COLORS = ['bg-surface-secondary', 'bg-border', 'bg-foreground-muted', 'bg-foreground-muted', 'bg-foreground'];

const Page = () => {
  const [activeTab, setActiveTab] = useState<TabKey>('overview');
  const levelInfo = getLevelInfo(PROFILE_LEVEL);
  const nextLevelInfo = LEVELS[PROFILE_LEVEL + 1] ?? null;

  const { Datasets: myDatasets, isLoadingDatasets, isErrorDatasets } = useMyDatasets();

  const tabs = useMemo(
    () =>
      TABS.map((t) =>
        t.key === 'datasets'
          ? { ...t, count: myDatasets ? String(myDatasets.total) : undefined }
          : t,
      ),
    [myDatasets],
  );

  const grid = useMemo(
    () =>
      Array.from({ length: CONTRIBUTION_WEEKS }, (_, w) =>
        Array.from({ length: CONTRIBUTION_DAYS }, (_, d) => seededLevel(w, d)),
      ),
    [],
  );

  return (
    <section className="page-container">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between gap-6">
        <div className="flex gap-x-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={svg}
            alt="J. Chen avatar"
            className="h-20 w-20 rounded-full border border-border bg-surface-secondary"
          />
          <div>
            <div className="flex items-center gap-x-2 flex-wrap">
              <h1 className="text-xl font-medium">J. Chen</h1>
              <StatusBadge status={'Verified'} />
              <span className="text-[10px] px-2 py-1 border border-border text-foreground-muted">
                MedTec CoreContributor
              </span>
            </div>
            <div className="text-sm text-foreground-muted mt-1 flex items-center gap-x-1.5">
              <span>@j.chen</span>
              <span>·</span>
              <LevelBadge level={PROFILE_LEVEL} size="xs" showRank={false} animated={false} />
              <span>
                {levelInfo.title} · Level {PROFILE_LEVEL + 1}
              </span>
            </div>
            <p className="text-sm text-foreground-muted mt-2 max-w-lg">
              Specializing in longitudinal healthcare data and NLP-driven clinical record
              anonymization. Lead maintainer for global_hospital_records.
            </p>
            <div className="flex gap-x-2 mt-3">
              <Button onClick={() => {}}>
                <FaUserPlus />
                Follow
              </Button>
              <Button onClick={() => {}} style="neutral-outlined">
                <FaCommentDots />
                Message
              </Button>
              <Button onClick={() => {}} style="neutral-outlined">
                <FaEllipsisH />
              </Button>
            </div>
          </div>
        </div>

        {/* Info panel */}
        <div className="border border-border bg-surface p-4 w-full lg:w-72 flex-shrink-0">
          <dl className="flex flex-col gap-y-2 text-sm">
            <div className="flex items-center gap-x-2">
              <FaCalendarAlt className="text-foreground-muted flex-shrink-0" />
              <dt className="text-foreground-muted w-20">Joined</dt>
              <dd>2023-03-15</dd>
            </div>
            <div className="flex items-center gap-x-2">
              <FaMapMarkerAlt className="text-foreground-muted flex-shrink-0" />
              <dt className="text-foreground-muted w-20">Location</dt>
              <dd>Berlin, DE</dd>
            </div>
            <div className="flex items-center gap-x-2">
              <FaLink className="text-foreground-muted flex-shrink-0" />
              <dt className="text-foreground-muted w-20">Website</dt>
              <dd className="text-blue-600 truncate">jchen.dev</dd>
            </div>
            <div className="flex items-center gap-x-2">
              <FaGithub className="text-foreground-muted flex-shrink-0" />
              <dt className="text-foreground-muted w-20">Github</dt>
              <dd className="text-blue-600">@jchen-data</dd>
            </div>
            <div className="flex items-center gap-x-2">
              <FaDatabase className="text-foreground-muted flex-shrink-0" />
              <dt className="text-foreground-muted w-20">Following</dt>
              <dd>1,204</dd>
            </div>
            <div className="flex items-center gap-x-2">
              <FaUserFriends className="text-foreground-muted flex-shrink-0" />
              <dt className="text-foreground-muted w-20">Followers</dt>
              <dd>1.3k</dd>
            </div>
          </dl>
          <div className="flex items-center gap-x-1.5 mt-3 pt-3 border-t border-border text-xs text-foreground-muted">
            <span className="h-2 w-2 rounded-full bg-green-500" />
            Active 2 hours ago
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-x-6 border-b border-border mt-6">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setActiveTab(t.key)}
            className={`flex items-center gap-x-2 pb-2 text-sm ${
              activeTab === t.key ? 'border-b-2 border-foreground font-medium' : 'text-foreground-muted'
            }`}
          >
            {t.icon}
            {t.label}
            {t.count && <span className="text-xs text-foreground-muted">{t.count}</span>}
          </button>
        ))}
      </div>

      {/* Body */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6">
        {/* Reputation panel */}
        <div className="bg-foreground text-background p-5 h-fit flex flex-col items-center text-center">
          <LevelBadge level={PROFILE_LEVEL} size="xl" className="mb-4" />
          <p className="text-sm font-medium">{levelInfo.title}</p>
          <p className="text-[10px] tracking-widest text-foreground-muted mt-1">
            RANK {PROFILE_LEVEL + 1} OF {LEVELS.length}
          </p>

          <div className="w-full mt-5 pt-4 border-t border-border text-left">
            <p className="text-[10px] tracking-widest text-foreground-muted mb-1">■ REPUTATION SCORE</p>
            <p className="text-4xl font-light">
              4,820<span className="text-sm text-foreground-muted ml-1">XP</span>
            </p>
          </div>

          <div className="w-full mt-4 text-left">
            <p className="text-[10px] text-foreground-muted mb-1">
              {nextLevelInfo ? `Progress to ${nextLevelInfo.title}` : 'Max level reached'}
            </p>
            <div className="h-1.5 w-full bg-surface-secondary rounded-full overflow-hidden">
              <div className="h-full bg-foreground" style={{ width: '62%' }} />
            </div>
            <p className="text-[10px] text-foreground-muted mt-1">
              1,820 / {nextLevelInfo?.minScore ?? levelInfo.minScore} XP
            </p>
          </div>

          <dl className="w-full flex flex-col gap-y-2 mt-5 pt-4 border-t border-border text-left">
            {REPUTATION_STATS.map((s) => (
              <div key={s.label} className="flex justify-between text-sm">
                <dt className="text-foreground-muted">{s.label}</dt>
                <dd className="font-medium">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right column */}
        <div className="flex flex-col gap-y-6">
          {activeTab === 'overview' && (
            <>
              {/* Achievements */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <p className="text-[10px] tracking-widest text-foreground-muted">■ ACHIEVEMENTS</p>
                  <div className="flex items-center gap-x-3">
                    <span className="text-xs text-foreground-muted">4 / 24 unlocked</span>
                    <button className="text-xs text-blue-600">View All</button>
                  </div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {ACHIEVEMENTS.map((a) => (
                    <div
                      key={a.key}
                      className={`p-4 flex flex-col gap-y-2 ${
                        a.unlocked ? 'bg-foreground text-background' : 'bg-surface-secondary text-foreground-muted'
                      }`}
                    >
                      <span
                        className={`h-9 w-9 flex items-center justify-center rounded-full ${
                          a.unlocked ? 'bg-surface/10' : 'bg-surface-secondary'
                        }`}
                      >
                        {a.unlocked ? a.icon : <FaLock className="text-xs" />}
                      </span>
                      <p className="text-xs font-medium uppercase tracking-wide">{a.title}</p>
                      <p className="text-[10px] opacity-60">{a.unlocked ? a.date : 'Locked'}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stat cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {STAT_CARDS.map((c) => (
                  <div
                    key={c.label}
                    className="border border-border bg-surface p-4 flex items-center gap-x-3"
                  >
                    <span className="h-9 w-9 flex items-center justify-center bg-foreground text-background flex-shrink-0">
                      {c.icon}
                    </span>
                    <div>
                      <p className="text-lg font-medium leading-none">{c.value}</p>
                      <p className="text-[10px] text-foreground-muted mt-1">{c.label}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Contribution activity */}
              <div className="border border-border bg-surface p-4">
                <div className="flex justify-between items-center mb-4">
                  <p className="text-[10px] tracking-widest text-foreground-muted">
                    ■ CONTRIBUTION ACTIVITY
                  </p>
                  <div className="flex items-center gap-x-2 text-[10px] text-foreground-muted">
                    <span>1,204 contributions in 2026</span>
                    <span>Less</span>
                    <div className="flex gap-x-0.5">
                      {LEVEL_COLORS.map((c) => (
                        <span key={c} className={`h-2.5 w-2.5 ${c}`} />
                      ))}
                    </div>
                    <span>More</span>
                  </div>
                </div>

                <div className="flex gap-x-1 overflow-x-auto pb-2">
                  <div className="flex flex-col gap-y-1 mr-1 text-[9px] text-foreground-muted justify-around pt-4">
                    <span>M</span>
                    <span>W</span>
                    <span>F</span>
                  </div>
                  <div>
                    <div className="flex gap-x-1 mb-1 text-[9px] text-foreground-muted">
                      {MONTH_LABELS.map((m) => (
                        <span
                          key={m}
                          style={{ width: `${(CONTRIBUTION_WEEKS / MONTH_LABELS.length) * 12}px` }}
                        >
                          {m}
                        </span>
                      ))}
                    </div>
                    <div className="flex gap-x-1">
                      {grid.map((week, wi) => (
                        <div key={wi} className="flex flex-col gap-y-1">
                          {week.map((level, di) => (
                            <span
                              key={di}
                              className={`h-2.5 w-2.5 ${LEVEL_COLORS[level]}`}
                              title={`${level} contributions`}
                            />
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-x-6 gap-y-2 mt-4 pt-4 border-t border-border text-xs">
                  <span className="flex items-center gap-x-1.5">
                    <FaFire className="text-orange-500" />
                    <span className="text-foreground-muted">Current Streak</span>
                    <span className="font-medium">12 days</span>
                  </span>
                  <span className="flex items-center gap-x-1.5">
                    <FaTrophy className="text-yellow-500" />
                    <span className="text-foreground-muted">Longest Streak</span>
                    <span className="font-medium">34 days</span>
                  </span>
                  <span className="flex items-center gap-x-1.5">
                    <FaCalendarAlt className="text-foreground-muted" />
                    <span className="text-foreground-muted">Active Days</span>
                    <span className="font-medium">218 / 365</span>
                  </span>
                </div>
              </div>

              {/* Popular datasets */}
              <div className="border border-border bg-surface p-4">
                <div className="flex justify-between items-center mb-3">
                  <p className="text-[10px] tracking-widest text-foreground-muted">■ POPULAR DATASETS</p>
                  <button
                    onClick={() => setActiveTab('datasets')}
                    className="text-xs text-blue-600 flex items-center gap-x-1"
                  >
                    View All {myDatasets ? myDatasets.total : POPULAR_DATASETS.length}
                  </button>
                </div>
                <ul className="flex flex-col divide-y divide-border">
                  {POPULAR_DATASETS.map((d) => (
                    <li key={d.name} className="flex items-center gap-x-3 py-3">
                      <span className="h-9 w-9 flex items-center justify-center bg-foreground text-background flex-shrink-0">
                        <FaDatabase />
                      </span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-x-2 flex-wrap">
                          <span className="text-sm font-medium truncate">{d.name}</span>
                          <StatusBadge status={d.status} />
                          {d.role && (
                            <span className="text-[9px] px-1.5 py-0.5 border border-border text-foreground-muted">
                              {d.role}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-foreground-muted truncate">{d.description}</p>
                      </div>
                      <div className="flex items-center gap-x-4 text-xs text-foreground-muted flex-shrink-0">
                        <span className="flex items-center gap-x-1">
                          <FaStar className="text-foreground-muted" />
                          {d.stars}
                        </span>
                        <span className="flex items-center gap-x-1">
                          <FaCodeFork className="text-foreground-muted" />
                          {d.forks}
                        </span>
                        <span className="hidden sm:inline">{d.size}</span>
                        <span className="hidden sm:inline">{d.version}</span>
                        <span>→</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}

          {/* Datasets tab */}
          {activeTab === 'datasets' && (
            <div className="border border-border bg-surface p-4">
              <div className="flex justify-between items-center mb-4">
                <p className="text-[10px] tracking-widest text-foreground-muted">
                  ■ DATASETS{myDatasets ? ` (${myDatasets.total})` : ''}
                </p>
                <Button onClick={() => {}} href="/datasets/new-dataset" style="neutral-outlined">
                  <FaPlus />
                  New dataset
                </Button>
              </div>

              {isLoadingDatasets && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <Skeleton key={i} className="h-48 w-full" />
                  ))}
                </div>
              )}

              {!isLoadingDatasets && isErrorDatasets && (
                <EmptyState
                  title="Could not load datasets"
                  description="Try refreshing the page."
                />
              )}

              {!isLoadingDatasets && !isErrorDatasets && myDatasets?.data.length === 0 && (
                <EmptyState
                  icon={<FaDatabase />}
                  title="No datasets yet"
                  description="Datasets you create or contribute to will show up here."
                  action={
                    <Button onClick={() => {}} href="/datasets/new-dataset">
                      <FaPlus />
                      New dataset
                    </Button>
                  }
                />
              )}

              {!isLoadingDatasets && myDatasets && myDatasets.data.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {myDatasets.data.map((d) => (
                    <DatasetCard key={d.id} dataset={d} href={`/datasets/${d.id}`} />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Page;
