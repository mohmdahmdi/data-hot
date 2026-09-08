'use client';

import Link from 'next/link';
import { FaNewspaper } from 'react-icons/fa';
import Skeleton from '@/components/Skeleton';
import EmptyState from '@/components/EmptyState';
import { BlogPost, BlogStatus } from '@/types/blog';

const GRID_COLS = 'grid-cols-[1fr_120px_100px_140px_90px]';

function shortDate(iso: string | null) {
  if (!iso) return '—';
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(iso));
}

function StatusPill({ status }: { status: BlogStatus }) {
  return (
    <span className="border border-border px-2 py-0.5 font-jetbrains text-[10px] uppercase tracking-wide text-foreground-muted">
      {status}
    </span>
  );
}

export default function BlogsTable({
  posts,
  isLoading,
}: {
  posts: BlogPost[];
  isLoading: boolean;
}) {
  return (
    <div className="flex-1 border border-border border-t-0 bg-surface">
      <div className={`grid ${GRID_COLS} h-12 bg-foreground text-xs font-semibold uppercase tracking-wide text-background`}>
        <div className="flex items-center border-r border-background/20 px-5">Post</div>
        <div className="flex items-center justify-center border-r border-background/20">Status</div>
        <div className="flex items-center justify-center border-r border-background/20">Featured</div>
        <div className="flex items-center justify-center border-r border-background/20">Published</div>
        <div className="flex items-center justify-center">Author</div>
      </div>

      {isLoading && (
        <div className="divide-y divide-border">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="p-4">
              <Skeleton className="h-8 w-full" />
            </div>
          ))}
        </div>
      )}

      {!isLoading && posts.length === 0 && (
        <div className="p-6">
          <EmptyState
            icon={<FaNewspaper />}
            title="No posts yet"
            description="Write the first DataHot post from New post."
          />
        </div>
      )}

      {!isLoading &&
        posts.map((post) => (
          <Link
            key={post.id}
            href={`/admin/blogs/${post.id}`}
            className={`grid ${GRID_COLS} cursor-pointer hover:bg-surface-secondary`}
          >
            <div className="flex flex-col justify-center border-r border-border px-5 py-3">
              <span className="truncate text-sm font-medium text-foreground">{post.title}</span>
              <span className="truncate font-jetbrains text-xs text-foreground-muted">/{post.slug}</span>
            </div>
            <div className="flex items-center justify-center border-r border-border">
              <StatusPill status={post.status} />
            </div>
            <div className="flex items-center justify-center border-r border-border font-jetbrains text-xs text-foreground-muted">
              {post.featured ? 'Yes' : '—'}
            </div>
            <div className="flex items-center justify-center border-r border-border font-jetbrains text-xs text-foreground-muted">
              {shortDate(post.publishedAt)}
            </div>
            <div className="flex items-center justify-center font-jetbrains text-xs text-foreground">
              {post.author.username}
            </div>
          </Link>
        ))}
    </div>
  );
}
