'use client';

import React, { useMemo, useState } from 'react';
import { Style, Avatar } from '@dicebear/core';
import definition from '@dicebear/styles/notionists.json' with { type: 'json' };
import { PageTitle } from '@/components/PageTitle';
import { StatusBadge } from '@/components/contributionTable/statusBadge';
import Button from '@/components/Button';
import { FaSeedling, FaCalendarAlt, FaUsers, FaLayerGroup, FaCircle } from 'react-icons/fa';
import { FaCodeFork, FaCodeMerge } from 'react-icons/fa6';

// ---------------------------------------------------------------------------
// Layout constants — everything is positioned from these, so the SVG
// connector layer and the HTML node/card layer always stay pixel-aligned.
// ---------------------------------------------------------------------------
const ROW_HEIGHT = 140;
const LANE_WIDTH = 260;
const PAD_TOP = 90;
const CENTER_X = 300;
const CARD_WIDTH = 210;

type Lane = -1 | 0 | 1;
type NodeType = 'created' | 'commit' | 'merge';

interface LineageNode {
  id: string;
  lane: Lane;
  row: number;
  parentIds: string[];
  type: NodeType;
  version: string;
  title: string;
  author: string;
  date: string;
  meta?: string;
  metaTone?: 'green' | 'gray';
  forkBadge?: { lane: Lane; name: string };
  mergedFrom?: string;
  current?: boolean;
  active?: boolean;
  pending?: boolean;
}

const LANES: Record<Lane, { name: string; role: string; status: 'Verified' | 'Pending' }> = {
  [-1]: { name: 'ehr_icd10_mappings_2026', role: 'FORK', status: 'Pending' },
  [0]: { name: 'global_hospital_records', role: 'ORIGIN · MAIN', status: 'Verified' },
  [1]: { name: 'clinical_nlp_corpus_v2', role: 'FORK', status: 'Verified' },
};

const NODES: LineageNode[] = [
  // ---- main trunk (lane 0) ----
  {
    id: 'm0',
    lane: 0,
    row: 0,
    parentIds: [],
    type: 'created',
    version: 'v1',
    title: 'Dataset created',
    author: 'j.chen',
    date: '2023-03-15',
    meta: '4 hospitals · DE region',
  },
  {
    id: 'm1',
    lane: 0,
    row: 1,
    parentIds: ['m0'],
    type: 'commit',
    version: 'v2',
    title: 'Initial ICD-10 normalization pipeline',
    author: 'j.chen',
    date: '2023-06-02',
    meta: '+180K rows',
    metaTone: 'green',
  },
  {
    id: 'm2',
    lane: 0,
    row: 2,
    parentIds: ['m1'],
    type: 'commit',
    version: 'v3',
    title: 'Stable snapshot',
    author: 'j.chen',
    date: '2024-02-10',
    forkBadge: { lane: 1, name: 'clinical_nlp_corpus_v2' },
  },
  {
    id: 'm3',
    lane: 0,
    row: 3,
    parentIds: ['m2'],
    type: 'commit',
    version: 'v4',
    title: 'Add EU hospital data — DE, FR, IT, NL, GB',
    author: 'j.chen',
    date: '2024-06-18',
    meta: '+5.2M rows',
    metaTone: 'green',
  },
  {
    id: 'm4',
    lane: 0,
    row: 4,
    parentIds: ['m3'],
    type: 'commit',
    version: 'v5',
    title: 'Pre-fork checkpoint',
    author: 'j.chen',
    date: '2024-11-02',
    forkBadge: { lane: -1, name: 'ehr_icd10_mappings_2026' },
  },
  {
    id: 'm5',
    lane: 0,
    row: 5,
    parentIds: ['m4'],
    type: 'commit',
    version: 'v6',
    title: 'Add APAC pilot batch — JP, KR',
    author: 'j.chen',
    date: '2025-03-20',
    meta: '+890K rows',
    metaTone: 'green',
  },
  {
    id: 'm6',
    lane: 0,
    row: 6,
    parentIds: ['m5'],
    type: 'commit',
    version: 'v7',
    title: 'Pre-merge checkpoint',
    author: 'j.chen',
    date: '2025-08-01',
  },
  {
    id: 'm7',
    lane: 0,
    row: 7,
    parentIds: ['m6', 'fb2'],
    type: 'merge',
    version: 'v8',
    title: 'Merged ICD-10 → ICD-11-CM mapping harmonization',
    author: 'j.chen',
    date: '2025-08-14',
    mergedFrom: 'ehr_icd10_mappings_2026',
  },
  {
    id: 'm8',
    lane: 0,
    row: 8,
    parentIds: ['m7'],
    type: 'commit',
    version: 'v13',
    title: "Schema migration: add 'drg_code' and 'insurance_type'",
    author: 'm.patel',
    date: '2026-01-12',
    meta: '+2 columns',
    metaTone: 'green',
  },
  {
    id: 'm9',
    lane: 0,
    row: 9,
    parentIds: ['m8'],
    type: 'commit',
    version: 'v14',
    title: 'Add APAC hospital records Q1 2026 — batch 14',
    author: 'r.okafor',
    date: '2026-01-15',
    meta: '+2.4M rows',
    metaTone: 'green',
    current: true,
  },

  // ---- fork A: clinical_nlp_corpus_v2 (lane 1) — diverged, never rejoined ----
  {
    id: 'fa1',
    lane: 1,
    row: 3,
    parentIds: ['m2'],
    type: 'created',
    version: 'v1',
    title: 'clinical_nlp_corpus_v2 created',
    author: 'm.patel',
    date: '2024-02-10',
  },
  {
    id: 'fa2',
    lane: 1,
    row: 4,
    parentIds: ['fa1'],
    type: 'commit',
    version: 'v2',
    title: 'Add clinical notes tokenizer',
    author: 'm.patel',
    date: '2024-07-01',
  },
  {
    id: 'fa3',
    lane: 1,
    row: 5,
    parentIds: ['fa2'],
    type: 'commit',
    version: 'v3',
    title: 'HIPAA-safe redaction v2',
    author: 'm.patel',
    date: '2025-01-15',
  },
  {
    id: 'fa4',
    lane: 1,
    row: 6,
    parentIds: ['fa3'],
    type: 'commit',
    version: 'v5',
    title: '12.4M documents milestone',
    author: 'm.patel',
    date: '2025-05-10',
  },
  {
    id: 'fa5',
    lane: 1,
    row: 7,
    parentIds: ['fa4'],
    type: 'commit',
    version: 'v6',
    title: 'Add pediatric encounter subset',
    author: 'm.patel',
    date: '2025-09-02',
  },
  {
    id: 'fa6',
    lane: 1,
    row: 8,
    parentIds: ['fa5'],
    type: 'commit',
    version: 'v7',
    title: "'nlp-ready' tag published",
    author: 'm.patel',
    date: '2026-01-08',
    active: true,
  },

  // ---- fork B: ehr_icd10_mappings_2026 (lane -1) — partially merged, still active ----
  {
    id: 'fb1',
    lane: -1,
    row: 5,
    parentIds: ['m4'],
    type: 'created',
    version: 'v1',
    title: 'ehr_icd10_mappings_2026 created',
    author: 'a.novak',
    date: '2024-11-02',
  },
  {
    id: 'fb2',
    lane: -1,
    row: 6,
    parentIds: ['fb1'],
    type: 'commit',
    version: 'v2',
    title: 'Draft ICD-10 → ICD-11-CM mapping table',
    author: 'a.novak',
    date: '2025-02-01',
  },
  {
    id: 'fb3',
    lane: -1,
    row: 8,
    parentIds: ['fb2'],
    type: 'commit',
    version: 'v3',
    title: 'Q1 2026 refresh',
    author: 'a.novak',
    date: '2026-01-10',
    pending: true,
  },
];

const NODE_MAP = Object.fromEntries(NODES.map((n) => [n.id, n]));

const laneX = (lane: Lane) => CENTER_X + lane * LANE_WIDTH;
const rowY = (row: number) => PAD_TOP + row * ROW_HEIGHT;

function connectorPath(parent: LineageNode, child: LineageNode) {
  const x1 = laneX(parent.lane);
  const y1 = rowY(parent.row);
  const x2 = laneX(child.lane);
  const y2 = rowY(child.row);
  if (x1 === x2) return `M ${x1} ${y1} L ${x2} ${y2}`;
  const midY = (y1 + y2) / 2;
  return `M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}`;
}

const avatarStyle = new Style(definition);
function avatarSvg(seed: string) {
  const avatar = new Avatar(avatarStyle, {
    seed,
    backgroundColor: '#f3f4f6',
  });
  return avatar.toString();
}

const AUTHORS = Array.from(new Set(NODES.map((n) => n.author)));
const AVATAR_CACHE: Record<string, string> = Object.fromEntries(
  AUTHORS.map((a) => [a, avatarSvg(a)]),
);

const NodeIcon = ({ node }: { node: LineageNode }) => {
  if (node.type === 'created') {
    return (
      <span className="h-5 w-5 rounded-full bg-foreground flex items-center justify-center">
        <FaSeedling className="text-background text-[10px]" />
      </span>
    );
  }
  if (node.type === 'merge') {
    return (
      <span className="h-5 w-5 bg-foreground rotate-45 flex items-center justify-center">
        <FaCodeMerge className="text-background text-[9px] -rotate-45" />
      </span>
    );
  }
  return (
    <span
      className={`h-3.5 w-3.5 rounded-full bg-surface border-2 ${
        node.lane === 0 ? 'border-foreground' : 'border-foreground-muted'
      }`}
    />
  );
};

const Page = () => {
  const [activeLane, setActiveLane] = useState<Lane | 'all'>('all');

  const totalHeight = rowY(9) + 120;
  const totalWidth = laneX(1) + CARD_WIDTH + 60;

  const isDimmed = (lane: Lane) => activeLane !== 'all' && activeLane !== lane;

  const totalVersions = NODES.length;
  const activeForks = 2;
  const contributors = AUTHORS.length;

  return (
    <section className="page-container">
      <div className="flex justify-between items-start flex-wrap gap-4">
        <PageTitle
          title="Lineage"
          topClass="font-jetbrains font-light mb-2"
          subtitle={
            <p className="text-sm text-foreground-muted">
              global_hospital_records · full lifecycle from origin to current version
            </p>
          }
        />
        <div className="flex gap-x-2">
          {(['all', 0, -1, 1] as (Lane | 'all')[]).map((l) => (
            <button
              key={String(l)}
              onClick={() => setActiveLane(l)}
              className={`text-xs px-3 py-1.5 border ${
                activeLane === l
                  ? 'bg-foreground text-background border-foreground'
                  : 'border-border text-foreground-muted hover:border-foreground-muted'
              }`}
            >
              {l === 'all' ? 'All Lineage' : l === 0 ? 'Main Branch' : LANES[l].name}
            </button>
          ))}
        </div>
      </div>

      {/* Overview stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
        {[
          { label: 'Origin', value: '2023-03-15', icon: <FaSeedling /> },
          { label: 'Total Versions', value: String(totalVersions), icon: <FaLayerGroup /> },
          { label: 'Active Forks', value: String(activeForks), icon: <FaCodeFork /> },
          { label: 'Contributors', value: String(contributors), icon: <FaUsers /> },
        ].map((s) => (
          <div
            key={s.label}
            className="border border-border bg-surface p-4 flex items-center gap-x-3"
          >
            <span className="h-9 w-9 flex items-center justify-center bg-foreground text-background flex-shrink-0">
              {s.icon}
            </span>
            <div>
              <p className="text-lg font-medium leading-none">{s.value}</p>
              <p className="text-[10px] text-foreground-muted mt-1">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-x-6 gap-y-2 mt-6 pt-4 border-t border-border text-xs text-foreground-muted">
        <span className="flex items-center gap-x-1.5">
          <span className="h-4 w-4 rounded-full bg-foreground flex items-center justify-center">
            <FaSeedling className="text-background text-[8px]" />
          </span>
          Dataset created
        </span>
        <span className="flex items-center gap-x-1.5">
          <span className="h-3 w-3 rounded-full bg-surface border-2 border-foreground" />
          Version commit
        </span>
        <span className="flex items-center gap-x-1.5">
          <span className="h-4 w-4 bg-foreground rotate-45 flex items-center justify-center">
            <FaCodeMerge className="text-background text-[7px] -rotate-45" />
          </span>
          Merge
        </span>
        <span className="flex items-center gap-x-1.5">
          <FaCodeFork className="text-foreground-muted" />
          Fork point
        </span>
        <span className="flex items-center gap-x-1.5">
          <span className="h-2 w-2 rounded-full bg-foreground animate-pulse" />
          Current version
        </span>
      </div>

      {/* Lane headers */}
      <div className="relative mt-6 overflow-x-auto">
        <div style={{ width: totalWidth, minWidth: totalWidth }}>
          <div className="relative h-16">
            {([-1, 0, 1] as Lane[]).map((lane) => (
              <div
                key={lane}
                className="absolute top-0 transition-opacity"
                style={{
                  left: laneX(lane) - 90,
                  width: 180,
                  opacity: isDimmed(lane) ? 0.3 : 1,
                }}
              >
                <div className="flex items-center gap-x-1.5">
                  <span className="text-[9px] tracking-widest text-foreground-muted">
                    {LANES[lane].role}
                  </span>
                </div>
                <p className="text-sm font-medium truncate mt-0.5">{LANES[lane].name}</p>
                <div className="mt-1">
                  <StatusBadge status={LANES[lane].status} />
                </div>
              </div>
            ))}
          </div>

          {/* Graph body */}
          <div className="relative" style={{ height: totalHeight }}>
            {/* Row separators (subtle, every version) */}
            {NODES.filter((n) => n.lane === 0).map((n) => (
              <div
                key={`sep-${n.id}`}
                className="absolute left-0 right-0 border-t border-border"
                style={{ top: rowY(n.row) }}
              />
            ))}

            {/* SVG connector layer */}
            <svg
              className="absolute inset-0 pointer-events-none"
              width={totalWidth}
              height={totalHeight}
            >
              {NODES.flatMap((child) =>
                child.parentIds.map((pid) => {
                  const parent = NODE_MAP[pid];
                  const crossLane = parent.lane !== child.lane;
                  const laneForOpacity = crossLane ? null : child.lane;
                  const dimmed =
                    activeLane !== 'all' && activeLane !== child.lane && activeLane !== parent.lane;
                  return (
                    <path
                      key={`${pid}-${child.id}`}
                      d={connectorPath(parent, child)}
                      fill="none"
                      stroke={parent.lane === 0 && child.lane === 0 ? 'var(--color-foreground)' : 'var(--color-foreground-muted)'}
                      strokeWidth={parent.lane === 0 && child.lane === 0 ? 2 : 1.5}
                      strokeDasharray={child.type === 'merge' && crossLane ? '4 3' : undefined}
                      opacity={dimmed ? 0.15 : 1}
                    />
                  );
                }),
              )}
            </svg>

            {/* Nodes + cards */}
            {NODES.map((node) => {
              const dimmed = isDimmed(node.lane);
              const cardLeft = laneX(node.lane) + (node.lane <= 0 ? 20 : 20);
              return (
                <React.Fragment key={node.id}>
                  {/* marker */}
                  <div
                    className="absolute z-10 transition-opacity"
                    style={{
                      left: laneX(node.lane),
                      top: rowY(node.row),
                      transform: 'translate(-50%, -50%)',
                      opacity: dimmed ? 0.25 : 1,
                    }}
                  >
                    {node.current && (
                      <span className="absolute inset-0 -m-2 rounded-full bg-foreground/20 animate-ping" />
                    )}
                    <NodeIcon node={node} />
                  </div>

                  {/* card */}
                  <div
                    className={`absolute transition-opacity border p-3 ${
                      node.current ? 'border-foreground bg-surface-secondary' : 'border-border bg-surface'
                    }`}
                    style={{
                      left: cardLeft,
                      top: rowY(node.row) - 44,
                      width: CARD_WIDTH,
                      opacity: dimmed ? 0.25 : 1,
                    }}
                  >
                    <div className="flex items-center justify-between gap-x-2">
                      <span className="text-[9px] px-1.5 py-0.5 bg-surface-secondary text-foreground-muted font-mono">
                        {node.version}
                      </span>
                      {node.current && (
                        <span className="text-[9px] text-foreground font-medium">YOU ARE HERE</span>
                      )}
                      {node.active && !node.current && (
                        <span className="text-[9px] text-foreground-muted flex items-center gap-x-1">
                          <FaCircle className="text-foreground text-[5px]" />
                          active
                        </span>
                      )}
                      {node.pending && <span className="text-[9px] text-foreground-muted">pending</span>}
                    </div>

                    <p className="text-xs font-medium mt-1.5 leading-snug line-clamp-2">
                      {node.title}
                    </p>

                    <div className="flex items-center gap-x-1.5 mt-2">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <div
                        className="h-4 w-4 rounded-full bg-surface-secondary overflow-hidden flex-shrink-0"
                        dangerouslySetInnerHTML={{ __html: AVATAR_CACHE[node.author] }}
                      />
                      <span className="text-[10px] text-foreground-muted">{node.author}</span>
                      <span className="text-[10px] text-foreground-muted">·</span>
                      <span className="text-[10px] text-foreground-muted flex items-center gap-x-1">
                        <FaCalendarAlt className="text-[8px]" />
                        {node.date}
                      </span>
                    </div>

                    {node.meta && (
                      <p
                        className={`text-[10px] mt-1.5 ${
                          node.metaTone === 'green' ? 'text-foreground font-medium' : 'text-foreground-muted'
                        }`}
                      >
                        {node.meta}
                      </p>
                    )}

                    {node.mergedFrom && (
                      <div className="mt-2 flex items-center gap-x-1 text-[10px] text-foreground-muted border-t border-border pt-2">
                        <FaCodeMerge className="text-foreground-muted" />
                        Merged from{' '}
                        <span className="text-foreground font-medium truncate">{node.mergedFrom}</span>
                      </div>
                    )}

                    {node.forkBadge && (
                      <button
                        onClick={() => setActiveLane(node.forkBadge!.lane)}
                        className="mt-2 flex items-center gap-x-1 text-[10px] text-foreground-muted border-t border-border pt-2 hover:text-foreground"
                      >
                        <FaCodeFork className="text-foreground-muted" />
                        Forked →{' '}
                        <span className="text-foreground font-medium truncate">
                          {node.forkBadge.name}
                        </span>
                      </button>
                    )}
                  </div>
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex justify-end mt-4">
        <Button onClick={() => setActiveLane('all')} style="neutral-outlined">
          Reset View
        </Button>
      </div>
    </section>
  );
};

export default Page;
