'use client';

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { PageTitle } from '../../../components/PageTitle';
import { StatusBadge } from '@/components/contributionTable/statusBadge';
import Button from '@/components/Button';
import { FaDownload, FaStar, FaUpload } from 'react-icons/fa';
import { FaCodeFork } from 'react-icons/fa6';
import FileInput from '../../../components/datasetProfile/FileInput';
import TabNavigator from '../../../components/datasetProfile/TabNavigator';
import RecordsTable from '../../../components/datasetProfile/RecordsTable';
import KeyValue from '../../../components/kpi/KeyValue';
import { avatarSvg, CornerMarks, Diamond, Panel } from '@/components/decorative/decorative';
import ChangelogTab from '@/components/datasetProfile/ChangeLog';
import QualityReportTab from '@/components/datasetProfile/QualityReport';

// ---------------------------------------------------------------------------
// Page content
// ---------------------------------------------------------------------------
const PageTitleSub = (
  <div className="flex items-center gap-x-2">
    <span className="h-1 w-1 bg-black rounded-full" />
    <div className="text-gray-500">HEALTHCARE</div>
    <StatusBadge status={'Verified'} />
    <span className="p-1 bg-white border border-gray-300">v14</span>
    <p className="text-xs text-gray-500">Updated 2026-01-15</p>
  </div>
);

const TABS: { key: string; label: string }[] = [
  { key: 'preview', label: 'Data Preview' },
  { key: 'changelog', label: 'Changelog' },
  { key: 'quality', label: 'Quality Report' },
  { key: 'lineage', label: 'Lineage' },
];

const STATS: { label: string; value: React.ReactNode }[] = [
  { label: 'Row Count', value: '48,204,771' },
  { label: 'File Size', value: '31.4 GB' },
  { label: 'Columns', value: '62' },
  { label: 'Version', value: 'v14' },
  { label: 'Format', value: 'Parquet' },
  { label: 'License', value: 'CC BY 4.0' },
  { label: 'Last Updated', value: '2026-01-15' },
  { label: 'Contributions', value: '1,204' },
  {
    label: 'Uptime SLA',
    value: (
      <span className="flex items-center gap-x-1">
        <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
        99.97%
      </span>
    ),
  },
];

const TAGS = ['#healthcare', '#hipaa', '#gdpr', '#icd-10', '#rrr', '#longitudinal'];

const SCHEMA_FIELDS: { name: string; type: string }[] = [
  { name: 'encounter_id', type: 'string' },
  { name: 'patient_hash', type: 'string' },
  { name: 'admission_ts', type: 'timestamp' },
  { name: 'discharge_ts', type: 'timestamp' },
  { name: 'hospital_id', type: 'string' },
  { name: 'country_iso', type: 'string' },
  { name: 'icd10_primary', type: 'string' },
  { name: 'icd10_secondary', type: 'string' },
];

const CONTRIBUTORS: { rank: number; name: string; level: string; commits: number }[] = [
  { rank: 1, name: 'r.okafor', level: 'Lvl 7', commits: 9840 },
  { rank: 2, name: 'm.patel', level: 'Lvl 6', commits: 7210 },
  { rank: 3, name: 'a.novak', level: 'Lvl 5', commits: 5480 },
  { rank: 4, name: 'j.chen', level: 'Lvl 4', commits: 3920 },
];

const COMMITS: {
  version: string;
  isLatest?: boolean;
  title: string;
  description: string;
  author: string;
  authorLevel: string;
  date: string;
  rowsDelta?: string;
  sizeDelta?: string;
  columnsDelta?: string;
  schemaDiff?: boolean;
}[] = [
  {
    version: 'v14',
    isLatest: true,
    title: 'Add APAC hospital records Q1 2026 - batch 14',
    description:
      'Coverage: Japan, South Korea, Singapore, Australia, New Zealand. ICD-10 normalization applied. PII redaction verified via pipeline v3.4.',
    author: 'r.okafor',
    authorLevel: 'Lvl 7',
    date: '2026-01-15 09:32',
    rowsDelta: '+2,411,820 rows',
    sizeDelta: '3.1 GB added',
  },
  {
    version: 'v13',
    title: "Schema migration: add 'drg_code' and 'insurance_type' columns",
    description:
      'DRG codes sourced from CMS 2026 grouper. Insurance type encoded as 4-value categorical: public/private/self-pay/unknown.',
    author: 'm.patel',
    authorLevel: 'Lvl 6',
    date: '2026-01-12 14:17',
    columnsDelta: '+2 columns',
    schemaDiff: true,
  },
  {
    version: 'v12',
    title: 'Add European hospital data - DE, FR, IT, NL, GB',
    description: '',
    author: 'j.chen',
    authorLevel: 'Lvl 4',
    date: '2026-01-10 11:44',
    rowsDelta: '+5,214,100 rows',
    sizeDelta: '7.2 GB added',
  },
];

const Page = () => {
  const [activeTab, setActiveTab] = useState<string>('preview');
  const reduceMotion = useReducedMotion();

  return (
    <section className="page-container">
      <div className="flex justify-between items-start">
        <PageTitle
          title="global_hospital_records"
          topClass="font-jetbrains font-light mb-2"
          subtitle={PageTitleSub}
        />
        <div className="flex gap-x-2 items-center">
          <Button onClick={() => {}} style="neutral-outlined">
            <FaStar />
            Star
          </Button>
          <Button onClick={() => {}} style="neutral-outlined">
            <FaCodeFork />
            Fork
          </Button>
          <Button onClick={() => {}} style="neutral-outlined">
            <FaDownload />
            Download
          </Button>
          <Button onClick={() => {}}>
            <FaUpload />
            Contribute
          </Button>
        </div>
      </div>

      <p className="text-gray-600 max-w-5xl">
        Longitudinal patient encounter records from 4,200+ hospitals across 68 countries. Includes
        admission/discharge events, procedure codes, ICD-10 classifications, and anonymized
        demographic vectors. Maintained under CC BY 4.0 with GDPR/HIPAA compliance metadata.
      </p>

      {/* Contribute panel */}
      <div className="relative mt-6 bg-black text-white p-6 overflow-hidden">
        <CornerMarks tone="light" />
        <svg className="absolute inset-0 h-full w-full opacity-[0.07] pointer-events-none">
          <defs>
            <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="white" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>

        <div className="relative mb-4 flex items-center gap-x-2">
          <span className="w-2 h-2 bg-gray-100" />
          <p className="text-xs tracking-widest text-gray-100">
            CONTRIBUTE TO <span className="font-jetbrains">GLOBAL_HOSPITAL_RECORDS</span>
          </p>
        </div>

        <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-6">
          <FileInput />
          <div className="flex flex-col gap-y-4">
            <div>
              <p className="text-[10px] tracking-widest text-gray-400 mb-1">CONTRIBUTION TITLE</p>
              <input
                type="text"
                placeholder="e.g. Add Q1 2026 hospital records — APAC region"
                className="w-full bg-transparent border border-gray-700 px-3 py-2 text-sm placeholder:text-gray-600 focus:outline-none focus:border-gray-400 transition-colors"
              />
            </div>
            <div>
              <p className="text-[10px] tracking-widest text-gray-400 mb-1">CONTRIBUTION NOTES</p>
              <textarea
                rows={4}
                placeholder="Describe the data source, coverage period, any known caveats or preprocessing applied..."
                className="w-full bg-transparent border border-gray-700 px-3 py-2 text-sm placeholder:text-gray-600 focus:outline-none focus:border-gray-400 resize-none transition-colors"
              />
            </div>
            <div className="grid grid-cols-2 gap-x-4">
              <div>
                <p className="text-[10px] tracking-widest text-gray-400 mb-1">SOURCE LICENSE</p>
                <select className="w-full bg-transparent border border-gray-700 px-3 py-2 text-sm focus:outline-none focus:border-gray-400 transition-colors">
                  <option>CC BY 4.0</option>
                  <option>CC BY-SA 4.0</option>
                  <option>CC0 1.0</option>
                  <option>Proprietary</option>
                </select>
              </div>
              <div>
                <p className="text-[10px] tracking-widest text-gray-400 mb-1">ROW ESTIMATE</p>
                <input
                  type="text"
                  placeholder="e.g. 2,400,000"
                  className="w-full bg-transparent border border-gray-700 px-3 py-2 text-sm placeholder:text-gray-600 focus:outline-none focus:border-gray-400 transition-colors"
                />
              </div>
            </div>
            <label className="flex items-start gap-x-2 text-xs text-gray-400">
              <input type="checkbox" className="mt-0.5" />I confirm this data complies with GDPR,
              HIPAA, and dataset license terms
            </label>
            <button className="group w-full bg-white text-black text-sm font-medium py-3 mt-2 flex items-center justify-center gap-x-2 hover:bg-gray-200 active:scale-[0.99] transition-all">
              <FaUpload className="text-xs transition-transform group-hover:-translate-y-0.5" />
              Submit Contribution for Review
            </button>
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6">
        {/* Sidebar */}
        <div className="flex flex-col gap-y-6">
          <Panel title="DATASET STATS">
            <KeyValue
              fields={STATS.map((s) => ({
                key: s.label,
                value: (
                  <span className="font-jetbrains font-light text-xs tabular-nums">{s.value}</span>
                ),
              }))}
            />
            <p className="text-[10px] tracking-widest text-gray-500 mt-4 mb-2">TAGS</p>
            <div className="flex flex-wrap gap-1.5">
              {TAGS.map((t) => (
                <span
                  key={t}
                  className="text-[10px] px-1.5 py-0.5 border border-neutral-300 text-neutral-600 hover:bg-black hover:text-white hover:border-black transition-colors cursor-default"
                >
                  {t}
                </span>
              ))}
            </div>
          </Panel>

          <Panel title="SCHEMA · 62 FIELDS">
            <ul className="flex flex-col -mx-4">
              {SCHEMA_FIELDS.map((f) => (
                <li
                  key={f.name}
                  className="group relative flex justify-between items-center text-sm px-4 py-1.5 hover:bg-neutral-50 transition-colors"
                >
                  <span className="absolute left-0 top-0 bottom-0 w-0.5 bg-black scale-y-0 group-hover:scale-y-100 origin-center transition-transform" />
                  <span className="font-mono text-[13px]">{f.name}</span>
                  <span className="text-[10px] px-1.5 py-0.5 border border-gray-300 text-gray-500">
                    {f.type}
                  </span>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel
            title="TOP CONTRIBUTORS"
            action={<button className="text-xs text-blue-600 hover:underline">View All</button>}
          >
            <ul className="flex flex-col gap-y-3">
              {CONTRIBUTORS.map((c) => (
                <li key={c.rank} className="flex items-center gap-x-3 group">
                  <span className="text-xs text-gray-400 w-3 font-mono">{c.rank}</span>
                  <div
                    className="h-7 w-7 bg-gray-100 border border-neutral-200 flex-shrink-0 overflow-hidden [&>svg]:h-full [&>svg]:w-full"
                    dangerouslySetInnerHTML={{ __html: avatarSvg(c.name) }}
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-x-2">
                      <span className="text-sm font-medium group-hover:underline underline-offset-2 decoration-neutral-300">
                        {c.name}
                      </span>
                      <span className="text-[9px] px-1 py-0.5 bg-black text-white">{c.level}</span>
                    </div>
                    <p className="text-[10px] text-gray-500 tabular-nums">
                      {c.commits.toLocaleString()} commits
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </Panel>
        </div>

        {/* Main content */}
        <div className="flex flex-col">
          <TabNavigator
            tabs={TABS}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            className="mb-4"
          />

          {activeTab === 'preview' && (
            <>
              <div className="relative border border-neutral-200">
                <CornerMarks />
                <RecordsTable />
              </div>

              <div className="flex justify-between items-center mt-6 mb-3">
                <p className="text-xs text-gray-500 flex items-center gap-x-1.5">
                  <span className="h-1.5 w-1.5 bg-black" />
                  1,204 commits · Latest: 2026-01-15
                </p>
                <div className="flex gap-x-2">
                  <Button onClick={() => {}} style="neutral-outlined">
                    <FaCodeFork />
                    Compare
                  </Button>
                  <Button onClick={() => {}} style="neutral-outlined">
                    Subscribe
                  </Button>
                </div>
              </div>

              {/* Commit timeline */}
              <div className="relative pl-7">
                <motion.div
                  className="absolute left-[9px] top-2 bottom-2 w-px bg-gradient-to-b from-black via-neutral-300 to-neutral-100 origin-top"
                  initial={reduceMotion ? false : { scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ duration: 0.9, ease: 'easeOut' }}
                />

                <div className="flex flex-col gap-y-3">
                  {COMMITS.map((c, i) => (
                    <motion.div
                      key={c.version}
                      initial={reduceMotion ? false : { opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08, duration: 0.4 }}
                      className="relative"
                    >
                      <span className="absolute -left-7 top-4">
                        <Diamond filled={c.isLatest} pulse={c.isLatest} />
                      </span>

                      <div className="group border border-gray-200 p-4 flex items-start justify-between gap-x-4 hover:border-black transition-colors">
                        <div className="flex items-start gap-x-3">
                          <div
                            className="h-6 w-6 bg-gray-100 border border-neutral-200 flex-shrink-0 overflow-hidden mt-0.5 [&>svg]:h-full [&>svg]:w-full"
                            dangerouslySetInnerHTML={{ __html: avatarSvg(c.author) }}
                          />
                          <div>
                            <div className="flex items-center gap-x-2 flex-wrap">
                              <span className="text-sm font-medium">{c.title}</span>
                              {c.isLatest && (
                                <span className="text-[9px] px-1.5 py-0.5 bg-black text-white">
                                  Latest
                                </span>
                              )}
                            </div>
                            {c.description && (
                              <p className="text-xs text-gray-500 mt-1 max-w-2xl">
                                {c.description}
                              </p>
                            )}
                            <div className="flex items-center gap-x-2 mt-2 text-[10px] text-gray-400 flex-wrap">
                              <span>{c.author}</span>
                              <span className="px-1 py-0.5 bg-gray-900 text-white">
                                {c.authorLevel}
                              </span>
                              <span>·</span>
                              <span className="font-mono">{c.version}</span>
                              {c.rowsDelta && (
                                <>
                                  <span>·</span>
                                  <span className="text-green-600">{c.rowsDelta}</span>
                                </>
                              )}
                              {c.sizeDelta && (
                                <>
                                  <span>·</span>
                                  <span>{c.sizeDelta}</span>
                                </>
                              )}
                              {c.columnsDelta && (
                                <>
                                  <span>·</span>
                                  <span className="text-green-600">{c.columnsDelta}</span>
                                </>
                              )}
                              {c.schemaDiff && (
                                <>
                                  <span>·</span>
                                  <span>Schema diff</span>
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                        <span className="text-[10px] text-gray-400 whitespace-nowrap font-mono">
                          {c.date}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </>
          )}

          {activeTab === 'changelog' && <ChangelogTab />}
          {activeTab === 'quality' && <QualityReportTab />}
          {activeTab === 'lineage' && (
            <p className="text-sm text-gray-500">Lineage content goes here.</p>
          )}
        </div>
      </div>
    </section>
  );
};

export default Page;
