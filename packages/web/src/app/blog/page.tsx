'use client';

import PublicMarketingLayout from '@/components/landing/PublicMarketingLayout';
import BlogCard from '@/components/blog/BlogCard';
import { usePublishedBlogs } from '@/hooks/useBlogs';
import Skeleton from '@/components/Skeleton';

export default function BlogIndexPage() {
  const { PublishedBlogs, isLoadingPublishedBlogs } = usePublishedBlogs({ limit: 24 });
  const posts = PublishedBlogs?.data ?? [];

  return (
    <PublicMarketingLayout>
      <main className="mx-auto max-w-6xl px-6 py-16">
        <p className="mb-3 flex items-center gap-x-2 text-[10px] tracking-widest text-foreground-muted">
          <span className="h-1.5 w-1.5 bg-foreground" />
          JOURNAL
        </p>
        <h1 className="font-jetbrains text-4xl font-light tracking-tight">Notes from the registry.</h1>
        <p className="mt-4 max-w-lg text-foreground-muted">
          Product writing, workflow notes, and how DataHot thinks about versioned data.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {isLoadingPublishedBlogs &&
            [...Array(6)].map((_, i) => <Skeleton key={i} className="h-72 w-full" />)}
          {!isLoadingPublishedBlogs && posts.length === 0 && (
            <p className="col-span-full text-sm text-foreground-muted">No published posts yet.</p>
          )}
          {posts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </main>
    </PublicMarketingLayout>
  );
}
