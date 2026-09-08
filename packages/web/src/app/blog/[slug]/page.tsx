'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import PublicMarketingLayout from '@/components/landing/PublicMarketingLayout';
import { usePublishedBlog } from '@/hooks/useBlogs';
import { markdownToHtml, readingTime } from '@/utils/markdown';
import Skeleton from '@/components/Skeleton';

export default function BlogArticlePage() {
  const params = useParams<{ slug: string }>();
  const { PublishedBlog, isLoadingPublishedBlog, isErrorPublishedBlog } = usePublishedBlog(
    params.slug,
  );

  return (
    <PublicMarketingLayout>
      <main className="mx-auto max-w-3xl px-6 py-16">
        <Link href="/blog" className="text-xs text-foreground-muted hover:text-foreground">
          ← Journal
        </Link>

        {isLoadingPublishedBlog && (
          <div className="mt-8 space-y-4">
            <Skeleton className="h-10 w-3/4" />
            <Skeleton className="h-64 w-full" />
          </div>
        )}

        {isErrorPublishedBlog && (
          <p className="mt-10 text-sm text-foreground-muted">This post is not published or does not exist.</p>
        )}

        {PublishedBlog && (
          <article className="mt-8">
            <p className="font-jetbrains text-[10px] tracking-widest text-foreground-muted">
              {PublishedBlog.publishedAt
                ? new Intl.DateTimeFormat('en-GB', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  }).format(new Date(PublishedBlog.publishedAt))
                : ''}
              {' · '}
              {readingTime(PublishedBlog.content ?? '')} min read
              {' · '}
              {PublishedBlog.author.username}
            </p>
            <h1 className="mt-3 font-jetbrains text-4xl font-light tracking-tight">{PublishedBlog.title}</h1>
            {PublishedBlog.excerpt && (
              <p className="mt-4 text-lg leading-relaxed text-foreground-muted">{PublishedBlog.excerpt}</p>
            )}
            {PublishedBlog.coverUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={PublishedBlog.coverUrl}
                alt=""
                className="mt-8 w-full border border-border object-cover"
              />
            )}
            <div
              className="blog-prose mt-10"
              dangerouslySetInnerHTML={{ __html: markdownToHtml(PublishedBlog.content ?? '') }}
            />
            {PublishedBlog.tags.length > 0 && (
              <div className="mt-12 flex flex-wrap gap-2">
                {PublishedBlog.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-border px-2 py-1 font-jetbrains text-[10px] text-foreground-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </article>
        )}
      </main>
    </PublicMarketingLayout>
  );
}
