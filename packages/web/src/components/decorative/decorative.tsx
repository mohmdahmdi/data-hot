import { Avatar, Style } from '@dicebear/core';
import { motion } from 'framer-motion';
import definition from '@dicebear/styles/notionists.json' with { type: 'json' };

const avatarStyle = new Style(definition);

/** Raw `<svg>...</svg>` markup — use with `dangerouslySetInnerHTML`, never as an `<img src>`. */
export function avatarSvg(seed: string, bg = '#f3f4f6') {
  return new Avatar(avatarStyle, { seed, backgroundColor: bg }).toString();
}

/** `data:image/svg+xml` URI — use as an `<img src>` / `next/image` src. */
export function avatarDataUri(seed: string, bg = '#f3f4f6') {
  return new Avatar(avatarStyle, { seed, backgroundColor: bg }).toDataUri();
}

export const CornerMarks = ({ tone = 'dark' }: { tone?: 'dark' | 'light' }) => {
  const c = tone === 'dark' ? 'border-foreground/60' : 'border-white/40';
  return (
    <>
      <span
        className={`pointer-events-none absolute -top-px -left-px h-2.5 w-2.5 border-l-2 border-t-2 ${c}`}
      />
      <span
        className={`pointer-events-none absolute -top-px -right-px h-2.5 w-2.5 border-r-2 border-t-2 ${c}`}
      />
      <span
        className={`pointer-events-none absolute -bottom-px -left-px h-2.5 w-2.5 border-l-2 border-b-2 ${c}`}
      />
      <span
        className={`pointer-events-none absolute -bottom-px -right-px h-2.5 w-2.5 border-r-2 border-b-2 ${c}`}
      />
    </>
  );
};

export const Panel = ({
  title,
  action,
  children,
}: {
  title: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) => (
  <div className="relative border border-border bg-surface">
    <CornerMarks />
    <div className="flex items-center justify-between px-3 h-11 border-b border-border bg-surface-secondary">
      <p className="flex items-center gap-x-2 text-[10px] tracking-widest text-foreground font-medium">
        <span className="h-1.5 w-1.5 bg-foreground" />
        {title}
      </p>
      {action}
    </div>
    <div className="p-4">{children}</div>
  </div>
);

export const Diamond = ({ filled, pulse }: { filled?: boolean; pulse?: boolean }) => (
  <span className="relative flex items-center justify-center h-3 w-3">
    {pulse && (
      <motion.span
        className="absolute h-3 w-3 rotate-45 bg-foreground"
        animate={{ opacity: [0.5, 0, 0.5], scale: [1, 1.9, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      />
    )}
    <span
      className={`relative block h-3 w-3 rotate-45 ${
        filled ? 'bg-foreground' : 'bg-surface border-2 border-border'
      }`}
    />
  </span>
);
