'use client';

import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { FaBold, FaCode, FaHeading, FaImage, FaItalic, FaListUl, FaQuoteRight } from 'react-icons/fa';
import { BlogPost, BlogStatus } from '@/types/blog';
import { markdownToHtml, readingTime, slugFromTitle } from '@/utils/markdown';
import {
  useCreateAdminBlog,
  useDeleteAdminBlog,
  useUpdateAdminBlog,
  useUploadBlogCover,
} from '@/hooks/useBlogs';
import Button from '@/components/Button';

type Draft = {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  tags: string;
  featured: boolean;
  status: BlogStatus;
};

const EMPTY: Draft = {
  title: '',
  slug: '',
  excerpt: '',
  content: '',
  tags: '',
  featured: false,
  status: 'draft',
};

function fromPost(post: BlogPost): Draft {
  return {
    title: post.title,
    slug: post.slug,
    excerpt: post.excerpt ?? '',
    content: post.content ?? '',
    tags: post.tags.join(', '),
    featured: post.featured,
    status: post.status,
  };
}

function toPayload(draft: Draft) {
  return {
    title: draft.title.trim(),
    slug: draft.slug.trim() || undefined,
    excerpt: draft.excerpt.trim(),
    content: draft.content,
    featured: draft.featured,
    status: draft.status,
    tags: draft.tags
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean),
  };
}

const SNIPPETS: { label: string; icon: ReactNode; insert: string }[] = [
  { label: 'Heading', icon: <FaHeading />, insert: '\n## ' },
  { label: 'Bold', icon: <FaBold />, insert: '**bold**' },
  { label: 'Italic', icon: <FaItalic />, insert: '*italic*' },
  { label: 'List', icon: <FaListUl />, insert: '\n- ' },
  { label: 'Quote', icon: <FaQuoteRight />, insert: '\n> ' },
  { label: 'Code', icon: <FaCode />, insert: '\n```\n\n```\n' },
];

export default function BlogEditor({ post }: { post?: BlogPost }) {
  const router = useRouter();
  const create = useCreateAdminBlog();
  const update = useUpdateAdminBlog();
  const uploadCover = useUploadBlogCover();
  const remove = useDeleteAdminBlog();
  const [draft, setDraft] = useState<Draft>(post ? fromPost(post) : EMPTY);
  const [slugLocked, setSlugLocked] = useState(Boolean(post));
  const [coverPreview, setCoverPreview] = useState<string | null>(post?.coverUrl ?? null);
  const [pendingCover, setPendingCover] = useState<File | null>(null);
  const [pane, setPane] = useState<'split' | 'write' | 'preview'>('split');
  const fileRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const saving = create.isPending || update.isPending || uploadCover.isPending;

  useEffect(() => {
    if (post) {
      setDraft(fromPost(post));
      setCoverPreview(post.coverUrl);
      setSlugLocked(true);
    }
  }, [post]);

  const words = draft.content.trim().split(/\s+/).filter(Boolean).length;
  const minutes = readingTime(draft.content);
  const previewHtml = useMemo(() => markdownToHtml(draft.content || '_Nothing to preview yet._'), [draft.content]);

  const patch = (partial: Partial<Draft>) => setDraft((prev) => ({ ...prev, ...partial }));

  const onTitle = (title: string) => {
    patch({ title, slug: slugLocked ? draft.slug : slugFromTitle(title) });
  };

  const insert = (snippet: string) => {
    const el = textareaRef.current;
    if (!el) {
      patch({ content: draft.content + snippet });
      return;
    }
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const next = draft.content.slice(0, start) + snippet + draft.content.slice(end);
    patch({ content: next });
    requestAnimationFrame(() => {
      el.focus();
      const pos = start + snippet.length;
      el.setSelectionRange(pos, pos);
    });
  };

  const onCover = (file: File | undefined) => {
    if (!file) return;
    setPendingCover(file);
    setCoverPreview(URL.createObjectURL(file));
  };

  const persist = async (status: BlogStatus) => {
    if (!draft.title.trim() || !draft.content.trim()) return;
    const payload = toPayload({ ...draft, status });
    let saved: BlogPost;
    if (post) {
      saved = await update.mutateAsync({ id: post.id, payload });
    } else {
      saved = await create.mutateAsync(payload);
    }
    if (pendingCover) {
      saved = await uploadCover.mutateAsync({ id: saved.id, file: pendingCover });
      setPendingCover(null);
    }
    if (!post) router.push(`/admin/blogs/${saved.id}`);
  };

  return (
    <div className="flex min-h-[calc(100vh-5rem)] flex-col bg-background">
      <header className="sticky top-0 z-20 flex flex-wrap items-center gap-3 border-b border-border bg-background/95 px-1 py-3 backdrop-blur">
        <div>
          <p className="font-jetbrains text-[10px] tracking-widest text-foreground-muted">
            {post ? 'EDIT POST' : 'NEW POST'}
          </p>
          <p className="text-sm font-medium">{draft.title || 'Untitled'}</p>
        </div>
        <p className="ml-auto font-jetbrains text-xs text-foreground-muted">
          {words} words · {minutes} min read
        </p>
        <div className="flex rounded-none border border-border text-xs">
          {(['write', 'split', 'preview'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setPane(mode)}
              className={`px-3 py-1.5 capitalize ${pane === mode ? 'bg-foreground text-background' : 'text-foreground-muted'}`}
            >
              {mode}
            </button>
          ))}
        </div>
        {post && (
          <Button
            style="secondary-outlined"
            disabled={saving || remove.isPending}
            onClick={async () => {
              if (!window.confirm('Delete this post?')) return;
              await remove.mutateAsync(post.id);
              router.push('/admin/blogs');
            }}
          >
            Delete
          </Button>
        )}
        <Button
          style="secondary"
          disabled={saving || !draft.title.trim()}
          onClick={() => persist('draft')}
        >
          Save draft
        </Button>
        <Button disabled={saving || !draft.title.trim() || !draft.content.trim()} onClick={() => persist('published')}>
          Publish
        </Button>
      </header>

      <div className="grid flex-1 grid-cols-1 gap-6 py-6 lg:grid-cols-[260px_minmax(0,1fr)]">
        <aside className="space-y-5">
          <div>
            <p className="mb-2 text-xs font-medium text-foreground-muted">Cover</p>
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="group relative flex h-36 w-full items-center justify-center overflow-hidden border border-dashed border-border bg-surface-secondary"
            >
              {coverPreview ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={coverPreview} alt="" className="h-full w-full object-cover" />
              ) : (
                <span className="flex flex-col items-center gap-2 text-xs text-foreground-muted">
                  <FaImage />
                  Add a cover image
                </span>
              )}
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="image/png,image/jpeg,image/webp,image/gif"
              className="hidden"
              onChange={(e) => onCover(e.target.files?.[0])}
            />
          </div>

          <label className="block text-xs font-medium text-foreground-muted">
            Slug
            <input
              value={draft.slug}
              onChange={(e) => {
                setSlugLocked(true);
                patch({ slug: e.target.value });
              }}
              className="mt-1 w-full border border-border bg-surface px-3 py-2 font-jetbrains text-sm text-foreground focus:border-foreground focus:outline-none"
            />
          </label>

          <label className="block text-xs font-medium text-foreground-muted">
            Excerpt
            <textarea
              rows={4}
              value={draft.excerpt}
              onChange={(e) => patch({ excerpt: e.target.value })}
              placeholder="One or two sentences for cards and search."
              className="mt-1 w-full border border-border bg-surface px-3 py-2 text-sm text-foreground focus:border-foreground focus:outline-none"
            />
          </label>

          <label className="block text-xs font-medium text-foreground-muted">
            Tags
            <input
              value={draft.tags}
              onChange={(e) => patch({ tags: e.target.value })}
              placeholder="product, lineage, forms"
              className="mt-1 w-full border border-border bg-surface px-3 py-2 text-sm text-foreground focus:border-foreground focus:outline-none"
            />
          </label>

          <label className="flex items-center justify-between border border-border bg-surface px-3 py-2 text-sm">
            <span>Featured on landing</span>
            <input
              type="checkbox"
              checked={draft.featured}
              onChange={(e) => patch({ featured: e.target.checked })}
            />
          </label>
        </aside>

        <section className="flex min-w-0 flex-col">
          <input
            value={draft.title}
            onChange={(e) => onTitle(e.target.value)}
            placeholder="Post title"
            className="mb-4 w-full bg-transparent font-jetbrains text-3xl font-light tracking-tight text-foreground placeholder:text-foreground-muted focus:outline-none"
          />

          <div className="mb-2 flex flex-wrap gap-1 border border-border bg-surface-secondary px-2 py-1">
            {SNIPPETS.map((s) => (
              <button
                key={s.label}
                type="button"
                title={s.label}
                onClick={() => insert(s.insert)}
                className="flex h-8 w-8 items-center justify-center text-foreground-muted hover:bg-background hover:text-foreground"
              >
                {s.icon}
              </button>
            ))}
          </div>

          <div
            className={`grid min-h-[520px] flex-1 border border-border ${
              pane === 'split' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'
            }`}
          >
            {pane !== 'preview' && (
              <textarea
                ref={textareaRef}
                value={draft.content}
                onChange={(e) => patch({ content: e.target.value })}
                placeholder={'# Start writing\n\nUse markdown. The preview updates as you type.'}
                className="h-full min-h-[520px] resize-none bg-surface p-4 font-jetbrains text-sm leading-relaxed text-foreground focus:outline-none"
              />
            )}
            {pane !== 'write' && (
              <div
                className={`blog-prose min-h-[520px] overflow-auto bg-background p-6 text-sm ${
                  pane === 'split' ? 'border-t border-border md:border-t-0 md:border-l' : ''
                }`}
                dangerouslySetInnerHTML={{ __html: previewHtml }}
              />
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
