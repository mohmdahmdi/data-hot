'use client';

import React, { useState } from 'react';
import { PageTitle } from '../../../components/PageTitle';
import { StatusBadge } from '@/components/contributionTable/statusBadge';
import Button from '@/components/Button';
import { FaDownload, FaStar, FaUpload, FaCloudUploadAlt, FaLock } from 'react-icons/fa';
import { FaCodeFork } from 'react-icons/fa6';

const PageTitleSub = (
  <div className="flex items-center gap-x-2">
    <span className="h-1 w-1 bg-black rounded-full"></span>
    <div className="text-gray-500">HEALTHCARE</div>
    <StatusBadge status={'Verified'} />
    <span className="p-1 bg-white border border-gray-300">v14</span>
    <p className="text-xs text-gray-500">Updated 2026-01-15</p>
  </div>
);

type TabKey = 'preview' | 'changelog' | 'quality' | 'lineage';

const TABS: { key: TabKey; label: string }[] = [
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
        <span className="h-2 w-2 rounded-full bg-green-500" />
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

const ROWS: {
  encounterId: string;
  patientHash: string;
  admissionTs: string;
  hospitalId: string;
  countryIso: string;
  icd10Primary: string;
  losDays: string;
  readmit90d: boolean;
  totalChargeUsd: string;
}[] = [
  {
    encounterId: 'ENC-00481920',
    patientHash: 'a8f3c2d91...',
    admissionTs: '2026-01-03 08:14:22',
    hospitalId: 'HSP-DE-0042',
    countryIso: 'DEU',
    icd10Primary: 'I21.0',
    losDays: '4.50',
    readmit90d: false,
    totalChargeUsd: '12,840.00',
  },
  {
    encounterId: 'ENC-00481921',
    patientHash: 'b7e2a1c84...',
    admissionTs: '2026-01-03 09:02:11',
    hospitalId: 'HSP-US-1187',
    countryIso: 'USA',
    icd10Primary: 'J18.9',
    losDays: '2.00',
    readmit90d: false,
    totalChargeUsd: '8,310.50',
  },
  {
    encounterId: 'ENC-00481922',
    patientHash: 'c4d9f7b22...',
    admissionTs: '2026-01-03 10:45:08',
    hospitalId: 'HSP-JP-0281',
    countryIso: 'JPN',
    icd10Primary: 'K80.2',
    losDays: '3.25',
    readmit90d: false,
    totalChargeUsd: '6,720.00',
  },
  {
    encounterId: 'ENC-00481923',
    patientHash: 'd1a8e573...',
    admissionTs: '2026-01-03 11:30:44',
    hospitalId: 'HSP-GB-0094',
    countryIso: 'GBR',
    icd10Primary: 'N18.3',
    losDays: '7.00',
    readmit90d: true,
    totalChargeUsd: '19,480.00',
  },
  {
    encounterId: 'ENC-00481924',
    patientHash: 'e9c3b6a11...',
    admissionTs: '2026-01-03 13:18:55',
    hospitalId: 'HSP-FR-0033',
    countryIso: 'FRA',
    icd10Primary: 'E11.9',
    losDays: '1.00',
    readmit90d: false,
    totalChargeUsd: '3,100.00',
  },
  {
    encounterId: 'ENC-00481925',
    patientHash: 'f2d7e9c44...',
    admissionTs: '2026-01-03 14:55:22',
    hospitalId: 'HSP-AU-0512',
    countryIso: 'AUS',
    icd10Primary: 'S72.0',
    losDays: '8.75',
    readmit90d: false,
    totalChargeUsd: '24,900.00',
  },
  {
    encounterId: 'ENC-00481926',
    patientHash: 'g5f1c8b77...',
    admissionTs: '2026-01-03 16:00:01',
    hospitalId: 'HSP-CA-0228',
    countryIso: 'CAN',
    icd10Primary: 'I63.4',
    losDays: '5.50',
    readmit90d: true,
    totalChargeUsd: '31,200.00',
  },
  {
    encounterId: 'ENC-00481927',
    patientHash: 'h8a4d2e66...',
    admissionTs: '2026-01-03 17:42:19',
    hospitalId: 'HSP-BR-0091',
    countryIso: 'BRA',
    icd10Primary: 'A90',
    losDays: '3.00',
    readmit90d: false,
    totalChargeUsd: '4,550.00',
  },
  {
    encounterId: 'ENC-00481928',
    patientHash: 'i3b6f9a55...',
    admissionTs: '2026-01-03 18:11:37',
    hospitalId: 'HSP-IN-0774',
    countryIso: 'IND',
    icd10Primary: 'O60',
    losDays: '2.00',
    readmit90d: false,
    totalChargeUsd: '1,820.00',
  },
  {
    encounterId: 'ENC-00481929',
    patientHash: 'j7c1e4b33...',
    admissionTs: '2026-01-03 19:29:05',
    hospitalId: 'HSP-ZA-0044',
    countryIso: 'ZAF',
    icd10Primary: 'B20',
    losDays: '14.00',
    readmit90d: false,
    totalChargeUsd: '2,240.00',
  },
  {
    encounterId: 'ENC-00481930',
    patientHash: 'k9d2f8c22...',
    admissionTs: '2026-01-03 20:00:44',
    hospitalId: 'HSP-US-0330',
    countryIso: 'USA',
    icd10Primary: 'C34.1',
    losDays: '12.00',
    readmit90d: true,
    totalChargeUsd: '48,720.00',
  },
  {
    encounterId: 'ENC-00481931',
    patientHash: 'l2e7a1d11...',
    admissionTs: '2026-01-03 21:14:09',
    hospitalId: 'HSP-KR-0119',
    countryIso: 'KOR',
    icd10Primary: 'M54.5',
    losDays: '1.00',
    readmit90d: false,
    totalChargeUsd: '2,960.00',
  },
  {
    encounterId: 'ENC-00481932',
    patientHash: 'm5f3b9e00...',
    admissionTs: '2026-01-03 22:07:31',
    hospitalId: 'HSP-MX-0068',
    countryIso: 'MEX',
    icd10Primary: 'G35',
    losDays: '9.00',
    readmit90d: false,
    totalChargeUsd: '7,650.00',
  },
  {
    encounterId: 'ENC-00481933',
    patientHash: 'n8g4c7a99...',
    admissionTs: '2026-01-03 23:55:48',
    hospitalId: 'HSP-IT-0204',
    countryIso: 'ITA',
    icd10Primary: 'I50.0',
    losDays: '6.00',
    readmit90d: true,
    totalChargeUsd: '16,400.00',
  },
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
  const [activeTab, setActiveTab] = useState<TabKey>('preview');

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
      <div className="mt-6 bg-black text-white p-6">
        <p className="text-xs tracking-widest text-gray-400 mb-4">
          ■ CONTRIBUTE TO GLOBAL_HOSPITAL_RECORDS
        </p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <label className="flex flex-col items-center justify-center gap-y-3 border-2 border-dashed border-gray-600 rounded-sm py-14 px-6 cursor-pointer hover:border-gray-400 transition-colors">
            <input type="file" accept=".csv,.json,.parquet,.jsonl" className="hidden" />
            <FaCloudUploadAlt className="text-2xl text-gray-400" />
            <p className="text-sm text-gray-300">Drag & drop CSV or JSON file here</p>
            <p className="text-xs text-gray-500">or click to browse · Max 5 GB</p>
            <span className="mt-2 px-4 py-2 border border-gray-600 text-xs text-gray-200">
              Browse Files
            </span>
            <div className="mt-4 text-center">
              <p className="text-[10px] tracking-widest text-gray-500 mb-2">ACCEPTED FORMATS</p>
              <div className="flex gap-x-2">
                {['.csv', '.json', '.parquet', '.jsonl'].map((f) => (
                  <span
                    key={f}
                    className="px-2 py-1 border border-gray-700 text-[10px] text-gray-400"
                  >
                    {f}
                  </span>
                ))}
              </div>
            </div>
          </label>

          <div className="flex flex-col gap-y-4">
            <div>
              <p className="text-[10px] tracking-widest text-gray-400 mb-1">CONTRIBUTION TITLE</p>
              <input
                type="text"
                placeholder="e.g. Add Q1 2026 hospital records — APAC region"
                className="w-full bg-transparent border border-gray-700 px-3 py-2 text-sm placeholder:text-gray-600 focus:outline-none focus:border-gray-400"
              />
            </div>
            <div>
              <p className="text-[10px] tracking-widest text-gray-400 mb-1">CONTRIBUTION NOTES</p>
              <textarea
                rows={4}
                placeholder="Describe the data source, coverage period, any known caveats or preprocessing applied..."
                className="w-full bg-transparent border border-gray-700 px-3 py-2 text-sm placeholder:text-gray-600 focus:outline-none focus:border-gray-400 resize-none"
              />
            </div>
            <div className="grid grid-cols-2 gap-x-4">
              <div>
                <p className="text-[10px] tracking-widest text-gray-400 mb-1">SOURCE LICENSE</p>
                <select className="w-full bg-transparent border border-gray-700 px-3 py-2 text-sm focus:outline-none focus:border-gray-400">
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
                  className="w-full bg-transparent border border-gray-700 px-3 py-2 text-sm placeholder:text-gray-600 focus:outline-none focus:border-gray-400"
                />
              </div>
            </div>
            <label className="flex items-start gap-x-2 text-xs text-gray-400">
              <input type="checkbox" className="mt-0.5" />I confirm this data complies with GDPR,
              HIPAA, and dataset license terms
            </label>
            <button className="w-full bg-white text-black text-sm font-medium py-3 mt-2 flex items-center justify-center gap-x-2 hover:bg-gray-200 transition-colors">
              <FaUpload className="text-xs" />
              Submit Contribution for Review
            </button>
          </div>
        </div>
      </div>

      {/* Main content: sidebar + tabs */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6">
        {/* Sidebar */}
        <div className="flex flex-col gap-y-6">
          <div className="border border-gray-200 p-4">
            <p className="text-[10px] tracking-widest text-gray-500 mb-3">■ DATASET STATS</p>
            <dl className="flex flex-col gap-y-2">
              {STATS.map((s) => (
                <div key={s.label} className="flex justify-between text-sm">
                  <dt className="text-gray-500">{s.label}</dt>
                  <dd className="font-medium">{s.value}</dd>
                </div>
              ))}
            </dl>
            <p className="text-[10px] tracking-widest text-gray-500 mt-4 mb-2">TAGS</p>
            <div className="flex flex-wrap gap-1">
              {TAGS.map((t) => (
                <span key={t} className="text-xs text-blue-600">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="border border-gray-200 p-4">
            <p className="text-[10px] tracking-widest text-gray-500 mb-3">■ SCHEMA · 62 fields</p>
            <ul className="flex flex-col gap-y-2">
              {SCHEMA_FIELDS.map((f) => (
                <li key={f.name} className="flex justify-between items-center text-sm">
                  <span>{f.name}</span>
                  <span className="text-[10px] px-1.5 py-0.5 border border-gray-300 text-gray-500">
                    {f.type}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-gray-200 p-4">
            <div className="flex justify-between items-center mb-3">
              <p className="text-[10px] tracking-widest text-gray-500">■ TOP CONTRIBUTORS</p>
              <button className="text-xs text-blue-600">View All</button>
            </div>
            <ul className="flex flex-col gap-y-3">
              {CONTRIBUTORS.map((c) => (
                <li key={c.rank} className="flex items-center gap-x-3">
                  <span className="text-xs text-gray-400 w-3">{c.rank}</span>
                  <span className="h-7 w-7 rounded-full bg-gray-200" />
                  <div className="flex-1">
                    <div className="flex items-center gap-x-2">
                      <span className="text-sm font-medium">{c.name}</span>
                      <span className="text-[9px] px-1 py-0.5 bg-black text-white">{c.level}</span>
                    </div>
                    <p className="text-[10px] text-gray-500">
                      {c.commits.toLocaleString()} commits
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Tabs + content */}
        <div className="flex flex-col gap-y-4">
          <div className="flex gap-x-6 border-b border-gray-200">
            {TABS.map((t) => (
              <button
                key={t.key}
                onClick={() => setActiveTab(t.key)}
                className={`pb-2 text-sm ${
                  activeTab === t.key ? 'border-b-2 border-black font-medium' : 'text-gray-500'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {activeTab === 'preview' && (
            <>
              <div className="flex justify-between items-center">
                <p className="text-xs text-gray-500">
                  Showing rows 1-13 of 48,204,771 · 62 columns · Sample partition 2026-01
                </p>
                <div className="flex gap-x-2">
                  <Button onClick={() => {}} style="neutral-outlined">
                    Filter
                  </Button>
                  <Button onClick={() => {}} style="neutral-outlined">
                    Columns
                  </Button>
                  <Button onClick={() => {}} style="neutral-outlined">
                    Copy
                  </Button>
                </div>
              </div>

              <div className="overflow-x-auto border border-gray-200">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200">
                      {[
                        '#',
                        'ENCOUNTER_ID',
                        'PATIENT_HASH',
                        'ADMISSION_TS',
                        'HOSPITAL_ID',
                        'COUNTRY_ISO',
                        'ICD10_PRIMARY',
                        'LOS_DAYS',
                        'READMIT_90D',
                        'TOTAL_CHARGE_USD',
                      ].map((h) => (
                        <th
                          key={h}
                          className="text-left px-3 py-2 text-[10px] tracking-wide text-gray-500 font-medium whitespace-nowrap"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {ROWS.map((r, i) => (
                      <tr key={r.encounterId} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="px-3 py-2 text-gray-400">{i + 1}</td>
                        <td className="px-3 py-2 text-blue-600 whitespace-nowrap">
                          {r.encounterId}
                        </td>
                        <td className="px-3 py-2 text-gray-500 whitespace-nowrap">
                          {r.patientHash}
                        </td>
                        <td className="px-3 py-2 whitespace-nowrap">{r.admissionTs}</td>
                        <td className="px-3 py-2 whitespace-nowrap">{r.hospitalId}</td>
                        <td className="px-3 py-2">{r.countryIso}</td>
                        <td className="px-3 py-2 text-blue-600">{r.icd10Primary}</td>
                        <td className="px-3 py-2">{r.losDays}</td>
                        <td className="px-3 py-2">{r.readmit90d ? 'true' : 'false'}</td>
                        <td className="px-3 py-2 whitespace-nowrap">{r.totalChargeUsd}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <button className="w-full flex items-center justify-center gap-x-2 py-3 text-xs text-gray-500 bg-gray-50 hover:bg-gray-100 border-t border-gray-200">
                  <FaLock className="text-[10px]" />
                  Load full dataset preview · 48M rows available
                </button>
              </div>

              {/* Changelog / commits list */}
              <div className="flex justify-between items-center mt-2">
                <p className="text-xs text-gray-500">1,204 commits · Latest: 2026-01-15</p>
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

              <div className="flex flex-col gap-y-3">
                {COMMITS.map((c) => (
                  <div
                    key={c.version}
                    className="border border-gray-200 p-4 flex items-start justify-between gap-x-4"
                  >
                    <div className="flex items-start gap-x-3">
                      <span className="h-3 w-3 border border-gray-400 mt-1 flex-shrink-0" />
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
                          <p className="text-xs text-gray-500 mt-1 max-w-2xl">{c.description}</p>
                        )}
                        <div className="flex items-center gap-x-2 mt-2 text-[10px] text-gray-400">
                          <span>{c.author}</span>
                          <span className="px-1 py-0.5 bg-gray-900 text-white">
                            {c.authorLevel}
                          </span>
                          <span>·</span>
                          <span>{c.version}</span>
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
                    <span className="text-[10px] text-gray-400 whitespace-nowrap">{c.date}</span>
                  </div>
                ))}
              </div>
            </>
          )}

          {activeTab === 'changelog' && (
            <p className="text-sm text-gray-500">Changelog content goes here.</p>
          )}
          {activeTab === 'quality' && (
            <p className="text-sm text-gray-500">Quality report content goes here.</p>
          )}
          {activeTab === 'lineage' && (
            <p className="text-sm text-gray-500">Lineage content goes here.</p>
          )}
        </div>
      </div>
    </section>
  );
};

export default Page;
