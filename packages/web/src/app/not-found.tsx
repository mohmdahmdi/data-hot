'use client';

import { usePathname } from 'next/navigation';
import { motion, useReducedMotion } from 'framer-motion';
import { FaArrowRight, FaDatabase } from 'react-icons/fa';
import { FaCodeFork } from 'react-icons/fa6';
import PublicMarketingLayout from '@/components/landing/PublicMarketingLayout';
import { Panel } from '@/components/decorative/decorative';
import Button from '@/components/Button';

const HISTORY_NODES = [
  { x: 30, hash: 'a1c9f2' },
  { x: 130, hash: '77e0b4' },
  { x: 230, hash: 'd4483a' },
];

const RESOLVE_STEPS = [
  { label: 'checking main branch', status: 'not found' },
  { label: 'checking dataset registry', status: 'not found' },
  { label: 'checking review queue', status: 'not found' },
];

export default function NotFound() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();

  return (
    <PublicMarketingLayout>
      <main className="mx-auto max-w-2xl px-6 py-20 text-center">
        <div className="mx-auto mb-10 flex w-fit items-center gap-x-2 border border-border bg-surface px-3 py-1.5 font-jetbrains text-[10px] tracking-widest text-foreground-muted">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-foreground/40" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-foreground" />
          </span>
          404 · UNRESOLVED REF
        </div>

        {/* Orphan commit graph: a clean branch history, and this request as a
            node that never got attached to it. */}
        <div className="relative mx-auto mb-4 h-[110px] w-full max-w-sm">
          <svg viewBox="0 0 340 110" className="h-full w-full overflow-visible text-foreground">
            <motion.path
              d="M30 60 H 230"
              stroke="currentColor"
              strokeWidth={1.5}
              fill="none"
              initial={reduceMotion ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
            />
            <motion.path
              d="M230 60 C 268 60, 268 24, 306 24"
              stroke="currentColor"
              strokeWidth={1.5}
              strokeDasharray="3 4"
              fill="none"
              initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.7 }}
            />

            {HISTORY_NODES.map((n, i) => (
              <motion.rect
                key={n.hash}
                x={n.x - 6}
                y={54}
                width={12}
                height={12}
                transform={`rotate(45 ${n.x} 60)`}
                fill="currentColor"
                initial={reduceMotion ? false : { opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.2, duration: 0.3 }}
              />
            ))}

            <motion.g
              initial={reduceMotion ? false : { opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1, duration: 0.3 }}
            >
              <motion.rect
                x={306 - 10}
                y={24 - 10}
                width={20}
                height={20}
                transform="rotate(45 306 24)"
                fill="none"
                stroke="currentColor"
                strokeWidth={1}
                animate={
                  reduceMotion ? {} : { scale: [1, 1.9, 1], opacity: [0.5, 0, 0.5] }
                }
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                style={{ transformOrigin: '306px 24px' }}
              />
              <rect
                x={306 - 6}
                y={24 - 6}
                width={12}
                height={12}
                transform="rotate(45 306 24)"
                fill="var(--color-background)"
                stroke="currentColor"
                strokeWidth={1.5}
              />
            </motion.g>
          </svg>

          <div className="pointer-events-none absolute inset-0">
            {HISTORY_NODES.map((n) => (
              <span
                key={n.hash}
                className="absolute top-[72px] -translate-x-1/2 font-jetbrains text-[9px] text-foreground-muted"
                style={{ left: `${(n.x / 340) * 100}%` }}
              >
                {n.hash}
              </span>
            ))}
            <span
              className="absolute top-[72px] -translate-x-1/2 font-jetbrains text-[9px] text-foreground-muted"
              style={{ left: `${(230 / 340) * 100}%` }}
            >
              main
            </span>
            <span
              className="absolute top-0 max-w-[110px] -translate-x-1/2 truncate font-jetbrains text-[9px] text-foreground-muted"
              style={{ left: `${(306 / 340) * 100}%` }}
              title={pathname}
            >
              this request
            </span>
          </div>
        </div>

        <p className="flex items-center justify-center gap-x-1.5 font-jetbrains text-[10px] tracking-widest text-foreground-muted">
          <FaCodeFork className="text-[9px]" />
          ORPHANED &mdash; NOT REACHABLE FROM MAIN
        </p>

        <h1 className="mt-6 font-jetbrains text-6xl font-light tracking-tight sm:text-7xl">
          404
        </h1>
        <p className="mt-4 text-lg text-foreground">This ref doesn&rsquo;t exist on any branch.</p>
        <p className="mx-auto mt-2 max-w-md text-sm text-foreground-muted">
          Whatever you were looking for was renamed, dropped in review, or never committed in
          the first place. It isn&rsquo;t in the registry, and it never merged.
        </p>

        <div className="mx-auto mt-10 max-w-md text-left">
          <Panel title="RESOLVE LOG">
            <div className="space-y-2 font-jetbrains text-[11px] leading-relaxed">
              <p className="break-all text-foreground">
                <span className="text-foreground-muted">$</span> datahot resolve {pathname}
              </p>
              {RESOLVE_STEPS.map((step) => (
                <div key={step.label} className="flex items-center justify-between gap-x-4">
                  <span className="text-foreground-muted">&rarr; {step.label}&hellip;</span>
                  <span className="text-foreground-muted">{step.status}</span>
                </div>
              ))}
              <p className="text-foreground">
                fatal: no dataset, row, or ref matches this path
                <span className="ml-1 inline-block h-3 w-1.5 animate-pulse bg-foreground align-middle" />
              </p>
            </div>
          </Panel>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Button onClick={() => {}} href="/">
            Back to home
            <FaArrowRight className="text-[10px]" />
          </Button>
          <Button onClick={() => {}} href="/datasets" style="neutral-outlined">
            <FaDatabase className="text-[10px]" />
            Browse datasets
          </Button>
        </div>
      </main>
    </PublicMarketingLayout>
  );
}
