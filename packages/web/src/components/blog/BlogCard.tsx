'use client';

import Link from 'next/link';
import { FaArrowRight } from 'react-icons/fa';
import { BlogPost } from '@/types/blog';

function formatDate(iso: string | null) {
  if (!iso) return '';
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(iso));
}

export default function BlogCard({
  post,
  featured = false,
  className = '',
}: {
  post: BlogPost;
  featured?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className={`group relative flex flex-col bg-surface transition-colors hover:bg-surface-secondary ${
        featured ? 'min-h-[280px]' : 'border border-border'
      } ${className}`}
    >
      {post.coverUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={post.coverUrl} alt="" className="h-40 w-full object-cover" />
      ) : (
        <div className="flex h-40 items-center justify-center border-b border-border bg-surface-secondary">
          <span className="h-2.5 w-2.5 rotate-45 bg-foreground" />
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <p className="font-jetbrains text-[10px] tracking-widest text-foreground-muted">
          {formatDate(post.publishedAt)}
          {post.tags[0] ? ` · ${post.tags[0]}` : ''}
        </p>
        <h3 className="mt-2 font-medium leading-snug">{post.title}</h3>
        {post.excerpt && (
          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-foreground-muted">{post.excerpt}</p>
        )}
        <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-xs text-foreground">
          Read
          <FaArrowRight className="text-[10px] transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
