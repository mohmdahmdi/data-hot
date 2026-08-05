'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';
import LevelBadge from './LevelBadge';
import { LEVELS } from '@/data/levels';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.5, delay },
});

const LevelsShowcase = () => {
  return (
    <section id="levels" className="border-t border-neutral-200 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 py-24">
        <motion.p
          {...fadeUp(0)}
          className="text-[10px] tracking-widest text-neutral-400 mb-3 flex items-center gap-x-2"
        >
          <span className="h-1.5 w-1.5 bg-black" />
          PROGRESSION
        </motion.p>
        <motion.h2
          {...fadeUp(0.05)}
          className="font-jetbrains font-light text-3xl tracking-tight max-w-lg"
        >
          Every contribution levels you up.
        </motion.h2>
        <motion.p {...fadeUp(0.1)} className="text-neutral-600 mt-4 max-w-lg leading-relaxed">
          Twelve ranks stand between Data Novice and Data God. Review contributions, ship clean
          datasets, and keep your streak alive — the badge on your profile is earned, not given.
        </motion.p>

        <div className="relative mt-16">
          <div className="absolute left-0 right-0 top-8 h-px bg-gradient-to-r from-neutral-200 via-neutral-300 to-neutral-400 hidden md:block" />

          <div className="flex md:grid md:grid-cols-6 lg:grid-cols-12 gap-x-2 gap-y-10 overflow-x-auto md:overflow-visible pb-4 md:pb-0 -mx-6 px-6 md:mx-0 md:px-0">
            {LEVELS.map((lvl, i) => (
              <motion.div
                key={lvl.level}
                {...fadeUp(i * 0.04)}
                className="flex flex-col items-center flex-shrink-0 w-20 md:w-auto"
              >
                <LevelBadge level={lvl.level} size={i >= 9 ? 'lg' : 'md'} />
                <p className="mt-3 text-[10px] tracking-wide text-neutral-500 text-center leading-tight">
                  {lvl.title}
                </p>
                <p className="text-[9px] font-jetbrains text-neutral-300 mt-0.5">
                  {lvl.maxScore === Infinity ? `${lvl.minScore}+` : `${lvl.minScore}–${lvl.maxScore}`}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div {...fadeUp(0.15)} className="mt-12 flex items-center justify-center">
          <a
            href="#"
            className="text-xs px-4 py-2.5 bg-black text-white hover:bg-neutral-800 transition-colors flex items-center gap-x-1.5"
          >
            Start earning XP
            <FaArrowRight className="text-[10px]" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default LevelsShowcase;
