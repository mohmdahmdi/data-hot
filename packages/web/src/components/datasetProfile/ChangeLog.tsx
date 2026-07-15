'use client';

import React, { useMemo, useState } from 'react';
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion';
import { FaChevronDown, FaSearch } from 'react-icons/fa';
import { CornerMarks, Diamond, avatarSvg } from '../decorative/decorative';
import { FaCodeFork } from 'react-icons/fa6';

type ChangeType = 'data' | 'schema' | 'fix' | 'major';

const TYPE_STYLE: Record<ChangeType, { label: string; class: string }> = {
  major: { label: 'Major', class: 'bg-black text-white' },
  data: { label: 'Data Addition', class: 'border border-neutral-300 text-neutral-600' },
  schema: { label: 'Schema Change', class: 'border border-neutral-300 text-neutral-600' },
  fix: { label: 'Fix', class: 'border border-neutral-300 text-neutral-600' },
};

type DiffChange = 'added' | 'removed' | 'modified';

interface DiffEntry {
  field: string;
  change: DiffChange;
}

interface Entry {
  version: string;
  type: ChangeType;
  isLatest?: boolean;
  title: string;
  description: string;
  author: string;
  authorLevel: string;
  date: string;
  rowsDelta?: string;
  sizeDelta?: string;
  columnsDelta?: string;
  diff?: DiffEntry[];
}

const ENTRIES: Entry[] = [
  {
    version: 'v14',
    type: 'data',
    isLatest: true,
    title: 'Add APAC hospital records Q1 2026 — batch 14',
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
    type: 'schema',
    title: "Schema migration: add 'drg_code' and 'insurance_type' columns",
    description:
      'DRG codes sourced from CMS 2026 grouper. Insurance type encoded as 4-value categorical: public/private/self-pay/unknown.',
    author: 'm.patel',
    authorLevel: 'Lvl 6',
    date: '2026-01-12 14:17',
    columnsDelta: '+2 columns',
    diff: [
      { field: 'drg_code', change: 'added' },
      { field: 'insurance_type', change: 'added' },
    ],
  },
  {
    version: 'v12',
    type: 'data',
    title: 'Add European hospital data — DE, FR, IT, NL, GB',
    description: 'Full ICD-10 normalization pass applied across the new region.',
    author: 'j.chen',
    authorLevel: 'Lvl 4',
    date: '2026-01-10 11:44',
    rowsDelta: '+5,214,100 rows',
    sizeDelta: '7.2 GB added',
  },
  {
    version: 'v11',
    type: 'fix',
    title: 'Fix timezone offset error in admission_ts for CAN region',
    description:
      'Approx. 40,000 rows had admission_ts shifted by -5h due to a DST handling bug in the ingestion pipeline.',
    author: 'a.novak',
    authorLevel: 'Lvl 5',
    date: '2026-01-06 08:02',
    diff: [{ field: 'admission_ts', change: 'modified' }],
  },
  {
    version: 'v10',
    type: 'major',
    title: 'v10.0 — HIPAA Safe Harbor re-certification',
    description:
      'Full re-run of de-identification pipeline against updated Safe Harbor rule set. All 18 identifiers re-verified.',
    author: 'j.chen',
    authorLevel: 'Lvl 4',
    date: '2025-12-20 17:10',
  },
  {
    version: 'v9',
    type: 'schema',
    title: "Deprecate 'legacy_payer_code' in favor of 'insurance_type'",
    description: 'Column retained for one release cycle before removal in v13.',
    author: 'm.patel',
    authorLevel: 'Lvl 6',
    date: '2025-11-02 10:55',
    diff: [{ field: 'legacy_payer_code', change: 'removed' }],
  },
];

const FILTERS: { key: 'all' | ChangeType; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'major', label: 'Major' },
  { key: 'data', label: 'Data Additions' },
  { key: 'schema', label: 'Schema Changes' },
  { key: 'fix', label: 'Fixes' },
];

const DIFF_STYLE: Record<DiffChange, string> = {
  added: 'text-green-600',
  removed: 'text-red-500 line-through decoration-red-300',
  modified: 'text-neutral-500',
};

const ChangelogTab = () => {
  const [filter, setFilter] = useState<'all' | ChangeType>('all');
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();

  const filtered = useMemo(
    () =>
      ENTRIES.filter((e) => (filter === 'all' ? true : e.type === filter)).filter((e) =>
        query.trim() ? e.title.toLowerCase().includes(query.trim().toLowerCase()) : true,
      ),
    [filter, query],
  );

  return (
    <div className="flex flex-col gap-y-4">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`text-[11px] px-2.5 py-1 border transition-colors ${
                filter === f.key
                  ? 'bg-black text-white border-black'
                  : 'border-neutral-300 text-neutral-500 hover:border-black hover:text-black'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className="relative w-full sm:w-56">
          <FaSearch className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[10px] text-neutral-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search changelog..."
            className="w-full border border-neutral-300 pl-7 pr-2 py-1.5 text-xs placeholder:text-neutral-400 focus:outline-none focus:border-black transition-colors"
          />
        </div>
      </div>

      <p className="text-xs text-neutral-400">
        {filtered.length} of {ENTRIES.length} versions
      </p>

      {/* Timeline */}
      <div className="relative pl-7">
        <motion.div
          className="absolute left-[9px] top-2 bottom-2 w-px bg-gradient-to-b from-black via-neutral-300 to-neutral-100 origin-top"
          initial={reduceMotion ? false : { scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        />

        <div className="flex flex-col gap-y-3">
          <AnimatePresence initial={false}>
            {filtered.map((e, i) => {
              const isOpen = expanded === e.version;
              return (
                <motion.div
                  key={e.version}
                  initial={reduceMotion ? false : { opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ delay: reduceMotion ? 0 : i * 0.05, duration: 0.35 }}
                  className="relative"
                >
                  <span className="absolute -left-7 top-4">
                    <Diamond filled={e.isLatest} pulse={e.isLatest} />
                  </span>

                  <div className="border border-neutral-200 hover:border-black transition-colors">
                    <button
                      onClick={() => setExpanded(isOpen ? null : e.version)}
                      className="w-full p-4 flex items-start justify-between gap-x-4 text-left"
                    >
                      <div className="flex items-start gap-x-3 min-w-0">
                        <div
                          className="h-6 w-6 bg-gray-100 border border-neutral-200 flex-shrink-0 overflow-hidden mt-0.5 [&>svg]:h-full [&>svg]:w-full"
                          dangerouslySetInnerHTML={{ __html: avatarSvg(e.author) }}
                        />
                        <div className="min-w-0">
                          <div className="flex items-center gap-x-2 flex-wrap">
                            <span className="text-sm font-medium">{e.title}</span>
                            {e.isLatest && (
                              <span className="text-[9px] px-1.5 py-0.5 bg-black text-white">
                                Latest
                              </span>
                            )}
                            <span
                              className={`text-[9px] px-1.5 py-0.5 ${TYPE_STYLE[e.type].class}`}
                            >
                              {TYPE_STYLE[e.type].label}
                            </span>
                          </div>
                          <p className="text-xs text-gray-500 mt-1 max-w-2xl">{e.description}</p>
                          <div className="flex items-center gap-x-2 mt-2 text-[10px] text-gray-400 flex-wrap">
                            <span>{e.author}</span>
                            <span className="px-1 py-0.5 bg-gray-900 text-white">
                              {e.authorLevel}
                            </span>
                            <span>·</span>
                            <span className="font-mono">{e.version}</span>
                            {e.rowsDelta && (
                              <>
                                <span>·</span>
                                <span className="text-green-600">{e.rowsDelta}</span>
                              </>
                            )}
                            {e.sizeDelta && (
                              <>
                                <span>·</span>
                                <span>{e.sizeDelta}</span>
                              </>
                            )}
                            {e.columnsDelta && (
                              <>
                                <span>·</span>
                                <span className="text-green-600">{e.columnsDelta}</span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-x-3 flex-shrink-0">
                        <span className="text-[10px] text-gray-400 whitespace-nowrap font-mono">
                          {e.date}
                        </span>
                        {e.diff && (
                          <FaChevronDown
                            className={`text-[10px] text-neutral-400 transition-transform ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        )}
                      </div>
                    </button>

                    <AnimatePresence>
                      {isOpen && e.diff && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden border-t border-neutral-100"
                        >
                          <div className="p-4 bg-neutral-50">
                            <p className="text-[10px] tracking-widest text-neutral-400 mb-2">
                              SCHEMA DIFF
                            </p>
                            <ul className="flex flex-col gap-y-1 font-mono text-xs">
                              {e.diff.map((d) => (
                                <li key={d.field} className="flex items-center gap-x-2">
                                  <span className="text-neutral-300">
                                    {d.change === 'added'
                                      ? '+'
                                      : d.change === 'removed'
                                        ? '−'
                                        : '~'}
                                  </span>
                                  <span className={DIFF_STYLE[d.change]}>{d.field}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      <div className="flex justify-center pt-2">
        <button className="flex items-center gap-x-2 text-xs text-neutral-500 hover:text-black transition-colors">
          <FaCodeFork className="text-[10px]" />
          Load older versions
        </button>
      </div>
    </div>
  );
};

export default ChangelogTab;
