'use client';

import React, { FormEvent, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  FaArrowRight,
  FaCheckCircle,
  FaClipboardList,
  FaDatabase,
  FaSearch,
  FaShareAlt,
  FaTable,
  FaTerminal,
} from 'react-icons/fa';
import { FaCodeFork } from 'react-icons/fa6';
import { HiOutlineDocumentText } from 'react-icons/hi';
import { MdOutlinePreview } from 'react-icons/md';
import { CornerMarks } from '@/components/decorative/decorative';
import LevelsShowcase from '@/components/levels/LevelsShowcase';
import LandingNav from '@/components/landing/LandingNav';
import HeroGraph from '@/components/landing/HeroGraph';
import LandingBlogSection from '@/components/landing/LandingBlogSection';
import { useAuth } from '@/hooks/useAuth';

const CAPABILITIES = [
  'CSV',
  'JSON',
  'Parquet',
  'DuckDB preview',
  'Public forms',
  'Review queue',
  'CC0',
  'CC-BY',
  'ODbL',
  'CDLA',
  'MinIO',
  'Licenses',
];

const FEATURES: { title: string; body: string; icon: React.ReactNode }[] = [
  {
    title: 'Versioned like a commit',
    body: 'Every upload becomes an immutable version — changelog, schema snapshot, and a Parquet file in object storage.',
    icon: <FaCodeFork />,
  },
  {
    title: 'Preview before you trust it',
    body: 'DuckDB infers schema and serves a live preview so you can inspect rows without downloading the whole file.',
    icon: <MdOutlinePreview />,
  },
  {
    title: 'Collect with a public form',
    body: 'Map fields to dataset columns, share a link, and take structured rows from anyone — no CSV inbox.',
    icon: <FaShareAlt />,
  },
  {
    title: 'Review, then publish',
    body: 'The gateway and review queue let you approve or reject contributions per record before they land in the table.',
    icon: <FaClipboardList />,
  },
  {
    title: 'Licenses travel with the data',
    body: 'CC0, CC-BY, ODbL, CDLA, and proprietary terms sit on the dataset itself — not in a wiki nobody opens.',
    icon: <HiOutlineDocumentText />,
  },
  {
    title: 'A registry, not a folder',
    body: 'Categories, tags, visibility, and a real explorer so people can find the current version — not last Tuesday’s email.',
    icon: <FaDatabase />,
  },
];

const STEPS = [
  {
    n: '01',
    title: 'Create',
    body: 'Name a dataset, pick a license and visibility, and define the columns the table must honor.',
  },
  {
    n: '02',
    title: 'Version',
    body: 'Upload CSV, JSON, or Parquet. DataHot converts, stores, and makes that version previewable.',
  },
  {
    n: '03',
    title: 'Collect',
    body: 'Share a form mapped to those columns. Submissions arrive as contributions, not attachments.',
  },
  {
    n: '04',
    title: 'Review',
    body: 'Approve or reject records in the queue. What you accept becomes the next published version.',
  },
];

const PRODUCT_SURFACES = [
  {
    title: 'Dataset explorer',
    href: '/datasets',
    body: 'Browse, filter, and open versioned datasets — schema, preview, and changelog in one place.',
    meta: 'Registry',
  },
  {
    title: 'Collection forms',
    href: '/gateway',
    body: 'Build a form on a dataset, copy the public link, and take structured rows from the field.',
    meta: 'Contribute',
  },
  {
    title: 'Review gateway',
    href: '/review',
    body: 'See incoming channels, pending counts, and decide what is allowed to merge.',
    meta: 'Quality',
  },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.5, delay },
});

const fadeIn = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay },
});

const Page = () => {
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const [query, setQuery] = useState('');
  const startHref = isAuthenticated ? '/datasets' : '/auth';

  const onSearch = (e: FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated) {
      router.push('/auth');
      return;
    }
    const q = query.trim();
    router.push(q ? `/datasets?q=${encodeURIComponent(q)}` : '/datasets');
  };

  const appHref = (path: string) => (isAuthenticated ? path : '/auth');

  return (
    <div className="min-h-screen bg-background text-foreground">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-foreground focus:px-3 focus:py-2 focus:text-background"
      >
        Skip to content
      </a>
      <LandingNav />

      <main id="main">
        <section className="relative overflow-hidden border-b border-border">
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full text-foreground opacity-[0.04]"
            aria-hidden
          >
            <defs>
              <pattern id="hero-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                <path d="M24 0 L0 0 0 24" fill="none" stroke="currentColor" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#hero-grid)" />
          </svg>

          <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-6 py-20 lg:grid-cols-2 lg:py-28">
            <div>
              <motion.p
                {...fadeIn(0)}
                className="mb-4 flex items-center gap-x-2 text-[10px] tracking-widest text-foreground-muted"
              >
                <span className="h-1.5 w-1.5 bg-foreground" />
                VERSION CONTROL FOR DATA
              </motion.p>
              <motion.h1
                {...fadeIn(0.05)}
                className="font-jetbrains text-4xl font-light leading-[1.1] tracking-tight sm:text-5xl"
              >
                Datasets, versioned
                <br />
                like code.
              </motion.h1>
              <motion.p
                {...fadeIn(0.1)}
                className="mt-6 max-w-md leading-relaxed text-foreground-muted"
              >
                Publish a dataset, upload Parquet-backed versions, collect rows through a public
                form, and review every contribution before it goes live. Built for teams who are
                done emailing CSVs.
              </motion.p>

              <motion.form {...fadeIn(0.15)} onSubmit={onSearch} className="mt-8 max-w-md">
                <label className="sr-only" htmlFor="landing-search">
                  Search datasets
                </label>
                <div className="flex items-center border border-foreground">
                  <span className="pl-3 text-foreground-muted">
                    <FaTerminal className="text-xs" />
                  </span>
                  <input
                    id="landing-search"
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="search the registry — e.g. mobility, climate, survey"
                    className="w-full bg-transparent px-3 py-3 font-mono text-sm placeholder:text-foreground-muted focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="flex flex-shrink-0 items-center gap-x-1.5 bg-foreground px-4 py-3 text-xs text-background transition-opacity hover:opacity-80"
                  >
                    <FaSearch className="text-[10px]" />
                    Search
                  </button>
                </div>
                <p className="mt-2 font-mono text-[10px] text-foreground-muted">
                  or{' '}
                  <Link
                    href={appHref('/datasets')}
                    className="text-foreground underline-offset-2 hover:underline"
                  >
                    browse the explorer
                  </Link>
                </p>
              </motion.form>

              <motion.div {...fadeIn(0.2)} className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href={startHref}
                  className="flex items-center gap-x-2 bg-foreground px-5 py-3 text-sm font-medium text-background transition-opacity hover:opacity-80"
                >
                  <FaTable className="text-xs" />
                  {isAuthenticated ? 'Open explorer' : 'Create your first dataset'}
                </Link>
                <Link
                  href={appHref('/datasets')}
                  className="border border-border px-5 py-3 text-sm transition-colors hover:border-foreground"
                >
                  Browse registry
                </Link>
              </motion.div>
            </div>

            <HeroGraph />
          </div>

          <div className="relative border-t border-border">
            <div className="mx-auto grid max-w-6xl grid-cols-2 sm:grid-cols-4">
              {[
                { value: 'Parquet', label: 'backed versions' },
                { value: 'Forms', label: 'for collection' },
                { value: 'Review', label: 'before publish' },
                { value: 'Licenses', label: 'on every dataset' },
              ].map((s, i) => (
                <div
                  key={s.label}
                  className={`px-6 py-6 ${i > 0 ? 'border-l border-border' : ''}`}
                >
                  <p className="font-jetbrains text-2xl font-light">{s.value}</p>
                  <p className="mt-1 text-[10px] tracking-widest text-foreground-muted">
                    {s.label.toUpperCase()}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-border bg-surface-secondary">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-2 px-6 py-4">
            <span className="mr-2 text-[10px] tracking-widest text-foreground-muted">STACK</span>
            {CAPABILITIES.map((item) => (
              <span
                key={item}
                className="border border-border bg-surface px-2.5 py-1 font-jetbrains text-[10px] text-foreground-muted"
              >
                {item}
              </span>
            ))}
          </div>
        </section>

        <section id="product" className="mx-auto max-w-6xl px-6 py-24">
          <motion.div {...fadeUp(0)} className="mb-14 max-w-lg">
            <p className="mb-3 flex items-center gap-x-2 text-[10px] tracking-widest text-foreground-muted">
              <span className="h-1.5 w-1.5 bg-foreground" />
              IN THE PRODUCT
            </p>
            <h2 className="font-jetbrains text-3xl font-light tracking-tight">
              A registry, a form, and a review queue — the loop that replaces the CSV email.
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 gap-px border border-border bg-border md:grid-cols-3">
            {PRODUCT_SURFACES.map((surface, i) => (
              <motion.div key={surface.title} {...fadeUp(i * 0.08)} className="relative bg-surface p-7">
                <CornerMarks />
                <p className="mb-4 font-jetbrains text-[10px] tracking-widest text-foreground-muted">
                  {surface.meta}
                </p>
                <h3 className="mb-2 text-base font-medium">{surface.title}</h3>
                <p className="mb-6 text-sm leading-relaxed text-foreground-muted">{surface.body}</p>
                <Link
                  href={appHref(surface.href)}
                  className="inline-flex items-center gap-1.5 text-xs text-foreground hover:underline"
                >
                  Open
                  <FaArrowRight className="text-[10px]" />
                </Link>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="features" className="border-t border-border">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <motion.div {...fadeUp(0)} className="mb-14 max-w-lg">
              <p className="mb-3 flex items-center gap-x-2 text-[10px] tracking-widest text-foreground-muted">
                <span className="h-1.5 w-1.5 bg-foreground" />
                WHAT YOU GET
              </p>
              <h2 className="font-jetbrains text-3xl font-light tracking-tight">
                Not a dump folder. A record of what happened to the table.
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 gap-px border border-border bg-border md:grid-cols-2">
              {FEATURES.map((f, i) => (
                <motion.div
                  key={f.title}
                  {...fadeUp(i * 0.06)}
                  className="group relative bg-background p-7 transition-colors hover:bg-surface"
                >
                  <CornerMarks />
                  <span className="mb-5 flex h-10 w-10 items-center justify-center bg-foreground text-sm text-background">
                    {f.icon}
                  </span>
                  <h3 className="mb-2 text-base font-medium">{f.title}</h3>
                  <p className="text-sm leading-relaxed text-foreground-muted">{f.body}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="how" className="border-t border-border bg-surface-secondary">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <motion.p
              {...fadeUp(0)}
              className="mb-3 flex items-center gap-x-2 text-[10px] tracking-widest text-foreground-muted"
            >
              <span className="h-1.5 w-1.5 bg-foreground" />
              THE WORKFLOW
            </motion.p>
            <motion.h2
              {...fadeUp(0.05)}
              className="mb-14 max-w-lg font-jetbrains text-3xl font-light tracking-tight"
            >
              From create to publish, in four steps.
            </motion.h2>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
              {STEPS.map((s, i) => (
                <motion.div key={s.n} {...fadeUp(i * 0.1)} className="relative">
                  <div className="mb-4 flex items-center gap-x-3">
                    <span className="font-jetbrains text-xs text-foreground-muted">{s.n}</span>
                    <div className="h-px flex-1 bg-border" />
                  </div>
                  <h3 className="mb-2 text-sm font-medium">{s.title}</h3>
                  <p className="text-xs leading-relaxed text-foreground-muted">{s.body}</p>
                  {i < STEPS.length - 1 && (
                    <FaArrowRight className="absolute -right-5 top-1 hidden text-[10px] text-foreground-muted md:block" />
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <LevelsShowcase />

        <section className="mx-auto max-w-6xl px-6 py-20">
          <motion.div
            {...fadeUp(0)}
            className="relative grid grid-cols-1 items-center gap-8 border border-foreground p-8 lg:grid-cols-[1fr_auto] lg:p-12"
          >
            <CornerMarks />
            <div>
              <p className="mb-3 flex items-center gap-x-2 text-[10px] tracking-widest text-foreground-muted">
                <FaCheckCircle className="text-[10px]" />
                TERMS ON THE DATASET
              </p>
              <h3 className="mb-3 font-jetbrains text-2xl font-light tracking-tight">
                Licenses and an audit trail, versioned with the table.
              </h3>
              <p className="max-w-lg text-sm leading-relaxed text-foreground-muted">
                Open licenses, proprietary options, and activity events live next to the data. The
                current version is always the one in the registry — not the file in someone&apos;s
                downloads folder.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 lg:flex-col">
              {['CC0', 'CC-BY 4.0', 'ODbL', 'CDLA', 'PROPRIETARY', 'AUDIT LOG'].map((tag) => (
                <span
                  key={tag}
                  className="whitespace-nowrap border border-border px-3 py-1.5 text-[10px] tracking-widest text-foreground-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        </section>

        <LandingBlogSection />

        <section className="border-t border-border">
          <div className="mx-auto max-w-3xl px-6 py-24 text-center">
            <motion.div {...fadeUp(0)}>
              <FaDatabase className="mx-auto mb-6 text-2xl text-foreground-muted" />
              <p className="font-jetbrains text-xl font-light leading-relaxed">
                Stop guessing which spreadsheet is live. Publish a version, share a form, review the
                rows, ship the table.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="bg-foreground text-background">
          <div className="relative mx-auto max-w-6xl px-6 py-20 text-center">
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full text-background opacity-[0.06]"
              aria-hidden
            >
              <defs>
                <pattern id="cta-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                  <path d="M24 0 L0 0 0 24" fill="none" stroke="currentColor" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#cta-grid)" />
            </svg>
            <motion.div {...fadeUp(0)} className="relative">
              <h2 className="mb-4 font-jetbrains text-3xl font-light tracking-tight sm:text-4xl">
                Put the next version in the registry.
              </h2>
              <p className="mx-auto mb-8 max-w-md text-background/70">
                Create a dataset, upload a file, share a form. The review queue is waiting.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <Link
                  href={startHref}
                  className="flex items-center gap-x-2 bg-background px-6 py-3 text-sm font-medium text-foreground transition-opacity hover:opacity-80"
                >
                  <FaTable className="text-xs" />
                  {isAuthenticated ? 'Open explorer' : 'Create your first dataset'}
                </Link>
                <Link
                  href={appHref('/datasets')}
                  className="border border-background/30 px-6 py-3 text-sm transition-colors hover:border-background"
                >
                  Browse registry
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-10 sm:flex-row">
          <div className="flex items-center gap-x-2">
            <span className="h-2 w-2 rotate-45 bg-foreground" />
            <span className="font-jetbrains text-xs tracking-tight">DataHot</span>
            <span className="ml-2 text-[10px] text-foreground-muted">© 2026</span>
          </div>
          <div className="flex gap-x-6 text-xs text-foreground-muted">
            <Link href={appHref('/datasets')} className="transition-colors hover:text-foreground">
              Explorer
            </Link>
            <Link href="/auth" className="transition-colors hover:text-foreground">
              Sign in
            </Link>
            <Link href="/blog" className="transition-colors hover:text-foreground">
              Journal
            </Link>
            <a href="#features" className="transition-colors hover:text-foreground">
              Features
            </a>
            <a href="#how" className="transition-colors hover:text-foreground">
              Workflow
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Page;
