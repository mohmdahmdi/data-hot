'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';
import LevelBadge from './LevelBadge';
import { LEVELS } from '@/data/levels';
import { useAuth } from '@/hooks/useAuth';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.5, delay },
});

const LevelsShowcase = () => {
  const { isAuthenticated } = useAuth();

  return (
    <section id="levels" className="overflow-hidden border-t border-border bg-background">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <motion.p
          {...fadeUp(0)}
          className="mb-3 flex items-center gap-x-2 text-[10px] tracking-widest text-foreground-muted"
        >
          <span className="h-1.5 w-1.5 bg-foreground" />
          PROGRESSION
        </motion.p>
        <motion.h2
          {...fadeUp(0.05)}
          className="max-w-lg font-jetbrains text-3xl font-light tracking-tight"
        >
          Every contribution levels you up.
        </motion.h2>
        <motion.p {...fadeUp(0.1)} className="mt-4 max-w-lg leading-relaxed text-foreground-muted">
          Twelve ranks stand between Data Novice and Data God. Review contributions, ship clean
          datasets, and keep your streak alive — the badge on your profile is earned, not given.
        </motion.p>

        <div className="relative mt-16">
          <div className="absolute top-8 right-0 left-0 hidden h-px bg-border md:block" />

          <div className="-mx-6 flex gap-x-2 gap-y-10 overflow-x-auto px-6 pb-4 md:mx-0 md:grid md:grid-cols-6 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-12">
            {LEVELS.map((lvl, i) => (
              <motion.div
                key={lvl.level}
                {...fadeUp(i * 0.04)}
                className="flex w-20 flex-shrink-0 flex-col items-center md:w-auto"
              >
                <LevelBadge level={lvl.level} size={i >= 9 ? 'lg' : 'md'} />
                <p className="mt-3 text-center text-[10px] leading-tight tracking-wide text-foreground-muted">
                  {lvl.title}
                </p>
                <p className="mt-0.5 font-jetbrains text-[9px] text-foreground-muted/60">
                  {lvl.maxScore === Infinity ? `${lvl.minScore}+` : `${lvl.minScore}–${lvl.maxScore}`}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div {...fadeUp(0.15)} className="mt-12 flex items-center justify-center">
          <Link
            href={isAuthenticated ? '/profile' : '/auth'}
            className="flex items-center gap-x-1.5 bg-foreground px-4 py-2.5 text-xs text-background transition-opacity hover:opacity-80"
          >
            Start earning XP
            <FaArrowRight className="text-[10px]" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default LevelsShowcase;
