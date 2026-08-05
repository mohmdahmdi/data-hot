/* eslint-disable @next/next/no-img-element */
'use client';

import React, { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

import {
  FaArrowRight,
  FaCodeBranch,
  FaSearch,
  FaShieldAlt,
  FaCheckCircle,
  FaDatabase,
  FaTerminal,
} from 'react-icons/fa';
import { FaCodeFork, FaCodeMerge } from 'react-icons/fa6';
import { avatarDataUri, CornerMarks } from '@/components/decorative/decorative';
import LevelsShowcase from '@/components/levels/LevelsShowcase';

type HeroNode = {
  id: string;
  x: number;
  y: number;
  parent?: string;
  delay: number;
  size: 'sm' | 'lg';
};

const HERO_NODES: HeroNode[] = [
  { id: 'a', x: 40, y: 260, delay: 0, size: 'lg' },
  { id: 'b', x: 40, y: 200, parent: 'a', delay: 0.3, size: 'sm' },
  { id: 'c', x: 40, y: 140, parent: 'b', delay: 0.6, size: 'sm' },
  { id: 'd', x: 130, y: 140, parent: 'c', delay: 0.9, size: 'sm' },
  { id: 'e', x: 40, y: 80, parent: 'c', delay: 1.1, size: 'sm' },
  { id: 'f', x: 130, y: 80, parent: 'd', delay: 1.4, size: 'sm' },
  { id: 'g', x: 40, y: 20, parent: 'e', delay: 1.6, size: 'lg' },
  { id: 'h', x: 220, y: 40, parent: 'f', delay: 1.9, size: 'sm' },
  { id: 'i', x: -50, y: 100, parent: 'b', delay: 2.1, size: 'sm' },
];
const NODE_MAP = Object.fromEntries(HERO_NODES.map((n) => [n.id, n]));

const HeroGraph = () => {
  const reduceMotion = useReducedMotion();
  const W = 320;
  const H = 300;
  const ox = 70;
  const oy = 40;

  return (
    <div className="relative h-[340px] w-full max-w-[420px] mx-auto lg:mx-0">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-full overflow-visible">
        <defs>
          <pattern id="hero-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M20 0 L0 0 0 20" fill="none" stroke="#e5e5e5" strokeWidth="1" />
          </pattern>
        </defs>
        <rect
          x={-100}
          y={-40}
          width={W + 150}
          height={H + 80}
          fill="url(#hero-grid)"
          opacity={0.6}
        />

        {HERO_NODES.map((n) => {
          if (!n.parent) return null;
          const p = NODE_MAP[n.parent];
          const x1 = p.x + ox,
            y1 = H - p.y - oy;
          const x2 = n.x + ox,
            y2 = H - n.y - oy;
          const d =
            x1 === x2
              ? `M${x1} ${y1} L${x2} ${y2}`
              : `M${x1} ${y1} C${x1} ${(y1 + y2) / 2}, ${x2} ${(y1 + y2) / 2}, ${x2} ${y2}`;
          return (
            <motion.path
              key={`${n.parent}-${n.id}`}
              d={d}
              fill="none"
              stroke="#000"
              strokeWidth={1.5}
              initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: n.delay, ease: 'easeOut' }}
            />
          );
        })}

        {HERO_NODES.map((n) => {
          const x = n.x + ox,
            y = H - n.y - oy;
          const s = n.size === 'lg' ? 14 : 9;
          return (
            <motion.g
              key={n.id}
              initial={reduceMotion ? false : { opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: n.delay }}
            >
              {n.size === 'lg' && (
                <motion.rect
                  x={x - s / 2}
                  y={y - s / 2}
                  width={s}
                  height={s}
                  transform={`rotate(45 ${x} ${y})`}
                  fill="none"
                  stroke="#000"
                  strokeWidth={1}
                  animate={reduceMotion ? {} : { scale: [1, 2.2, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{
                    duration: 2.4,
                    repeat: Infinity,
                    delay: n.delay,
                    ease: 'easeInOut',
                  }}
                  style={{ transformOrigin: `${x}px ${y}px` }}
                />
              )}
              <rect
                x={x - s / 2}
                y={y - s / 2}
                width={s}
                height={s}
                transform={`rotate(45 ${x} ${y})`}
                fill={n.size === 'lg' ? '#000' : '#fff'}
                stroke="#000"
                strokeWidth={n.size === 'lg' ? 0 : 1.5}
              />
            </motion.g>
          );
        })}
      </svg>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.3, duration: 0.5 }}
        className="absolute top-2 right-0 bg-white border border-black px-2 py-1 text-[10px] font-mono flex items-center gap-x-1.5"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
        v14 · live
      </motion.div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// Content
// ---------------------------------------------------------------------------
const STATS = [
  { value: '48.2M+', label: 'rows tracked' },
  { value: '4,200+', label: 'source datasets' },
  { value: '68', label: 'countries covered' },
  { value: '1,204', label: 'contributions / mo' },
];

const FEATURES: { title: string; body: string; icon: React.ReactNode }[] = [
  {
    title: 'Full lineage, always',
    body: 'Every fork, merge, and version is a node in a real graph — not a changelog you have to trust.',
    icon: <FaCodeFork />,
  },
  {
    title: 'Quality scored automatically',
    body: 'Completeness, validity, and outlier checks run on every version. No manual spreadsheet audits.',
    icon: <FaCheckCircle />,
  },
  {
    title: 'Schema diffs you can read',
    body: 'See exactly what changed between versions — fields added, removed, or redefined — before you pull.',
    icon: <FaDatabase />,
  },
  {
    title: 'Compliance built in',
    body: 'GDPR and HIPAA attestations travel with the dataset, not in a separate document nobody opens.',
    icon: <FaShieldAlt />,
  },
];

const STEPS = [
  {
    n: '01',
    title: 'Fork',
    body: 'Branch any public dataset into your own workspace without touching the source.',
  },
  {
    n: '02',
    title: 'Contribute',
    body: 'Upload a batch, patch a schema, or fix bad rows. Every change is a versioned commit.',
  },
  {
    n: '03',
    title: 'Validate',
    body: 'Automatic quality checks run on submission — completeness, format, outliers, duplicates.',
  },
  {
    n: '04',
    title: 'Merge',
    body: 'Approved contributions merge back, and the full lineage stays traceable, forever.',
  },
];

const CONTRIBUTORS = ['r.okafor', 'm.patel', 'a.novak', 'j.chen', 's.tanaka', 'l.moreau'];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.5, delay },
});

const Page = () => {
  const contributorAvatars = useMemo(
    () => CONTRIBUTORS.map((c) => ({ name: c, uri: avatarDataUri(c) })),
    [],
  );

  return (
    <div className="bg-white text-black">
      {/* NAV */}
      <header className="border-b border-neutral-200">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-x-2">
            <span className="h-2.5 w-2.5 bg-black rotate-45" />
            <span className="font-jetbrains font-medium tracking-tight text-sm">STRATA</span>
          </div>
          <nav className="hidden md:flex items-center gap-x-8 text-xs text-neutral-500">
            <a href="#" className="hover:text-black transition-colors">
              Explore
            </a>
            <a href="#features" className="hover:text-black transition-colors">
              Features
            </a>
            <a href="#how" className="hover:text-black transition-colors">
              How it works
            </a>
            <a href="#levels" className="hover:text-black transition-colors">
              Levels
            </a>
            <a href="#" className="hover:text-black transition-colors">
              Docs
            </a>
          </nav>
          <div className="flex items-center gap-x-3">
            <a
              href="#"
              className="hidden sm:block text-xs text-neutral-500 hover:text-black transition-colors"
            >
              Sign in
            </a>
            <a
              href="#"
              className="text-xs px-3.5 py-2 bg-black text-white hover:bg-neutral-800 transition-colors flex items-center gap-x-1.5"
            >
              Get Started
              <FaArrowRight className="text-[10px]" />
            </a>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-neutral-200">
        <div className="max-w-6xl mx-auto px-6 py-20 lg:py-28 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.p
              {...fadeUp(0)}
              className="text-[10px] tracking-widest text-neutral-400 mb-4 flex items-center gap-x-2"
            >
              <span className="h-1.5 w-1.5 bg-black" />
              VERSION CONTROL FOR DATA
            </motion.p>
            <motion.h1
              {...fadeUp(0.05)}
              className="font-jetbrains font-light text-4xl sm:text-5xl leading-[1.1] tracking-tight"
            >
              Datasets, versioned
              <br />
              like code.
            </motion.h1>
            <motion.p {...fadeUp(0.1)} className="text-neutral-600 mt-6 max-w-md leading-relaxed">
              Fork, contribute, and trace the full lineage of every dataset — from first commit to
              production. Built for teams who can&apos;t afford to lose track of where their data
              came from.
            </motion.p>

            <motion.div {...fadeUp(0.15)} className="mt-8 max-w-md">
              <div className="relative border border-black flex items-center">
                <span className="pl-3 text-neutral-400">
                  <FaTerminal className="text-xs" />
                </span>
                <input
                  type="text"
                  placeholder="search datasets — e.g. hospital records, clinical nlp..."
                  className="w-full bg-transparent px-3 py-3 text-sm placeholder:text-neutral-400 focus:outline-none font-mono"
                />
                <button className="bg-black text-white px-4 py-3 text-xs flex items-center gap-x-1.5 hover:bg-neutral-800 transition-colors flex-shrink-0">
                  <FaSearch className="text-[10px]" />
                  Search
                </button>
              </div>
              <p className="text-[10px] text-neutral-400 mt-2 font-mono">
                try: <span className="text-neutral-600">icd-10</span> ·{' '}
                <span className="text-neutral-600">genomics</span> ·{' '}
                <span className="text-neutral-600">geospatial</span>
              </p>
            </motion.div>

            <motion.div {...fadeUp(0.2)} className="flex items-center gap-x-3 mt-8">
              <div className="flex -space-x-2">
                {contributorAvatars.slice(0, 5).map((c) => (
                  <img
                    key={c.name}
                    src={c.uri}
                    alt={c.name}
                    className="h-7 w-7 rounded-full border-2 border-white bg-neutral-100"
                  />
                ))}
              </div>
              <p className="text-xs text-neutral-500">
                Joined by <span className="text-black font-medium">2,400+</span> data engineers this
                quarter
              </p>
            </motion.div>
          </div>

          <HeroGraph />
        </div>

        {/* Stat strip */}
        <div className="border-t border-neutral-200">
          <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-4">
            {STATS.map((s, i) => (
              <div
                key={s.label}
                className={`px-6 py-6 ${i > 0 ? 'border-l border-neutral-200' : ''}`}
              >
                <p className="font-jetbrains text-2xl font-light tabular-nums">{s.value}</p>
                <p className="text-[10px] tracking-widest text-neutral-400 mt-1">
                  {s.label.toUpperCase()}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="max-w-6xl mx-auto px-6 py-24">
        <motion.div {...fadeUp(0)} className="max-w-lg mb-14">
          <p className="text-[10px] tracking-widest text-neutral-400 mb-3 flex items-center gap-x-2">
            <span className="h-1.5 w-1.5 bg-black" />
            WHAT YOU GET
          </p>
          <h2 className="font-jetbrains font-light text-3xl tracking-tight">
            Not just storage. A record of everything that happened to your data.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-neutral-200 border border-neutral-200">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              {...fadeUp(i * 0.08)}
              className="group relative bg-white p-7 hover:bg-neutral-50 transition-colors"
            >
              <CornerMarks />
              <span className="h-10 w-10 flex items-center justify-center bg-black text-white text-sm mb-5">
                {f.icon}
              </span>
              <h3 className="font-medium text-base mb-2">{f.title}</h3>
              <p className="text-sm text-neutral-500 leading-relaxed">{f.body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="border-t border-neutral-200 bg-neutral-50">
        <div className="max-w-6xl mx-auto px-6 py-24">
          <motion.p
            {...fadeUp(0)}
            className="text-[10px] tracking-widest text-neutral-400 mb-3 flex items-center gap-x-2"
          >
            <span className="h-1.5 w-1.5 bg-black" />
            THE WORKFLOW
          </motion.p>
          <motion.h2
            {...fadeUp(0.05)}
            className="font-jetbrains font-light text-3xl tracking-tight mb-14 max-w-lg"
          >
            From fork to production, in four steps.
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {STEPS.map((s, i) => (
              <motion.div key={s.n} {...fadeUp(i * 0.1)} className="relative">
                <div className="flex items-center gap-x-3 mb-4">
                  <span className="font-jetbrains text-xs text-neutral-400">{s.n}</span>
                  <div className="h-px flex-1 bg-neutral-300" />
                </div>
                <h3 className="font-medium text-sm mb-2">{s.title}</h3>
                <p className="text-xs text-neutral-500 leading-relaxed">{s.body}</p>
                {i < STEPS.length - 1 && (
                  <FaArrowRight className="hidden md:block absolute -right-5 top-1 text-[10px] text-neutral-300" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* LEVELS */}
      <LevelsShowcase />

      {/* COMPLIANCE */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <motion.div
          {...fadeUp(0)}
          className="relative border border-black p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-8 items-center"
        >
          <CornerMarks />
          <div>
            <p className="text-[10px] tracking-widest text-neutral-400 mb-3 flex items-center gap-x-2">
              <FaShieldAlt className="text-[10px]" />
              COMPLIANCE, NOT AN AFTERTHOUGHT
            </p>
            <h3 className="font-jetbrains font-light text-2xl tracking-tight mb-3">
              Every regulated dataset ships with its own audit trail.
            </h3>
            <p className="text-sm text-neutral-500 max-w-lg leading-relaxed">
              License terms, GDPR attestations, and HIPAA de-identification metadata are attached to
              the dataset itself — versioned alongside the data, not lost in a wiki somewhere.
            </p>
          </div>
          <div className="flex flex-wrap lg:flex-col gap-2">
            {['GDPR', 'HIPAA', 'CC BY 4.0', 'AUDIT LOG'].map((tag) => (
              <span
                key={tag}
                className="text-[10px] tracking-widest px-3 py-1.5 border border-neutral-300 text-neutral-600 whitespace-nowrap"
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>
      </section>

      {/* FIELD NOTE */}
      <section className="border-t border-neutral-200">
        <div className="max-w-3xl mx-auto px-6 py-24 text-center">
          <motion.div {...fadeUp(0)}>
            <FaCodeMerge className="mx-auto text-2xl text-neutral-300 mb-6" />
            <p className="font-jetbrains font-light text-xl leading-relaxed">
              &ldquo;We used to email CSVs and hope everyone had the latest one. Now the lineage
              graph just — shows us. Nobody asks &lsquo;which version is this&rsquo; anymore.&rdquo;
            </p>
            <div className="flex items-center justify-center gap-x-3 mt-8">
              <img
                src={avatarDataUri('r.okafor')}
                alt="r.okafor"
                className="h-9 w-9 rounded-full bg-neutral-100"
              />
              <div className="text-left">
                <p className="text-sm font-medium">r.okafor</p>
                <p className="text-xs text-neutral-400">Lead Data Engineer, Contributor Lvl 7</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-black text-white">
        <div className="max-w-6xl mx-auto px-6 py-20 text-center relative">
          <svg className="absolute inset-0 h-full w-full opacity-[0.06] pointer-events-none">
            <defs>
              <pattern id="cta-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                <path d="M24 0 L0 0 0 24" fill="none" stroke="white" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#cta-grid)" />
          </svg>
          <motion.div {...fadeUp(0)} className="relative">
            <h2 className="font-jetbrains font-light text-3xl sm:text-4xl tracking-tight mb-4">
              Start tracking your data&apos;s history today.
            </h2>
            <p className="text-neutral-400 max-w-md mx-auto mb-8">
              Free for public datasets. No credit card, no CSV emails, no more guessing which
              version is live.
            </p>
            <div className="flex items-center justify-center gap-x-3">
              <a
                href="#"
                className="bg-white text-black px-6 py-3 text-sm font-medium hover:bg-neutral-200 transition-colors flex items-center gap-x-2"
              >
                <FaCodeBranch className="text-xs" />
                Create Your First Dataset
              </a>
              <a
                href="#"
                className="border border-neutral-700 px-6 py-3 text-sm hover:border-neutral-500 transition-colors"
              >
                Browse Registry
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-neutral-200">
        <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-x-2">
            <span className="h-2 w-2 bg-black rotate-45" />
            <span className="font-jetbrains text-xs tracking-tight">STRATA</span>
            <span className="text-[10px] text-neutral-400 ml-2">© 2026</span>
          </div>
          <div className="flex gap-x-6 text-xs text-neutral-500">
            <a href="#" className="hover:text-black transition-colors">
              Terms
            </a>
            <a href="#" className="hover:text-black transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-black transition-colors">
              API
            </a>
            <a href="#" className="hover:text-black transition-colors">
              Status
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Page;
