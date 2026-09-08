'use client';

import React, { useMemo, useState } from 'react';
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion';
import { FaSearch } from 'react-icons/fa';
import { Diamond, avatarSvg } from '../decorative/decorative';
import { DatasetVersion } from '@/types/datasets';
import { formatDate } from '@/utils/formatDate';
import { formatBytes } from '@/utils/formatBytes';

interface Props {
  versions: DatasetVersion[];
}

const ChangelogTab = ({ versions }: Props) => {
  const [query, setQuery] = useState('');
  const reduceMotion = useReducedMotion();

  const sorted = useMemo(
    () => [...versions].sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1)),
    [versions],
  );

  const filtered = useMemo(
    () =>
      sorted.filter((v) =>
        query.trim()
          ? (v.changelog || '').toLowerCase().includes(query.trim().toLowerCase()) ||
            v.versionNumber.toLowerCase().includes(query.trim().toLowerCase())
          : true,
      ),
    [sorted, query],
  );

  if (versions.length === 0) {
    return (
      <p className="text-sm text-foreground-muted py-8 text-center">
        No versions yet — upload a file from the Contribute panel above to create the first one.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-xs text-foreground-muted">
          {filtered.length} of {versions.length} versions
        </p>
        <div className="relative w-full sm:w-56">
          <FaSearch className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[10px] text-foreground-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search changelog..."
            className="w-full border border-border pl-7 pr-2 py-1.5 text-xs placeholder:text-foreground-muted focus:outline-none focus:border-foreground transition-colors"
          />
        </div>
      </div>

      <div className="relative pl-7">
        <motion.div
          className="absolute left-[9px] top-2 bottom-2 w-px bg-gradient-to-b from-black via-neutral-300 to-neutral-100 origin-top"
          initial={reduceMotion ? false : { scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        />

        <div className="flex flex-col gap-y-3">
          <AnimatePresence initial={false}>
            {filtered.map((v, i) => (
              <motion.div
                key={v.id}
                initial={reduceMotion ? false : { opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ delay: reduceMotion ? 0 : i * 0.05, duration: 0.35 }}
                className="relative"
              >
                <span className="absolute -left-7 top-4">
                  <Diamond filled={v.isCurrent} pulse={v.isCurrent} />
                </span>

                <div className="border border-border hover:border-foreground transition-colors">
                  <div className="w-full p-4 flex items-start justify-between gap-x-4 text-left">
                    <div className="flex items-start gap-x-3 min-w-0">
                      <div
                        className="h-6 w-6 bg-surface-secondary border border-border flex-shrink-0 overflow-hidden mt-0.5 [&>svg]:h-full [&>svg]:w-full"
                        dangerouslySetInnerHTML={{
                          __html: avatarSvg(v.creator?.username || 'unknown'),
                        }}
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-x-2 flex-wrap">
                          <span className="text-sm font-medium font-mono">{v.versionNumber}</span>
                          {v.isCurrent && (
                            <span className="text-[9px] px-1.5 py-0.5 bg-foreground text-background">
                              Current
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-foreground-muted mt-1 max-w-2xl">
                          {v.changelog || 'No changelog notes provided.'}
                        </p>
                        <div className="flex items-center gap-x-2 mt-2 text-[10px] text-foreground-muted flex-wrap">
                          <span>{v.creator?.username || 'unknown'}</span>
                          <span>·</span>
                          <span className="text-foreground-muted">
                            {v.totalRecords.toLocaleString()} rows
                          </span>
                          <span>·</span>
                          <span>{formatBytes(v.fileSize)}</span>
                        </div>
                      </div>
                    </div>
                    <span className="text-[10px] text-foreground-muted whitespace-nowrap font-mono">
                      {formatDate(v.createdAt)}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default ChangelogTab;
