'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';
import { usePublishedBlogs } from '@/hooks/useBlogs';
import BlogCard from '@/components/blog/BlogCard';
import { CornerMarks } from '@/components/decorative/decorative';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.5, delay },
});

export default function LandingBlogSection() {
  const { PublishedBlogs, isLoadingPublishedBlogs } = usePublishedBlogs({
    featured: true,
    limit: 3,
  });
  const posts = PublishedBlogs?.data ?? [];

  if (!isLoadingPublishedBlogs && posts.length === 0) return null;

  return (
    <section id="journal" className="border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <motion.div {...fadeUp(0)} className="mb-14 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-lg">
            <p className="mb-3 flex items-center gap-x-2 text-[10px] tracking-widest text-foreground-muted">
              <span className="h-1.5 w-1.5 bg-foreground" />
              JOURNAL
            </p>
            <h2 className="font-jetbrains text-3xl font-light tracking-tight">
              Notes from the registry.
            </h2>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs text-foreground hover:underline"
          >
            All posts
            <FaArrowRight className="text-[10px]" />
          </Link>
        </motion.div>

        {isLoadingPublishedBlogs ? (
          <div className="grid grid-cols-1 gap-px border border-border bg-border md:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-72 bg-surface" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-px border border-border bg-border md:grid-cols-3">
            {posts.map((post, i) => (
              <motion.div key={post.id} {...fadeUp(i * 0.08)} className="relative bg-surface">
                <CornerMarks />
                <BlogCard post={post} featured />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
