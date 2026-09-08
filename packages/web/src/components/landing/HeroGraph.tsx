'use client';

import { motion, useReducedMotion } from 'framer-motion';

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
    <div className="relative mx-auto h-[340px] w-full max-w-[420px] text-foreground lg:mx-0">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-full w-full overflow-visible">
        <defs>
          <pattern id="hero-node-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M20 0 L0 0 0 20" fill="none" stroke="currentColor" strokeWidth="1" />
          </pattern>
        </defs>
        <rect
          x={-100}
          y={-40}
          width={W + 150}
          height={H + 80}
          fill="url(#hero-node-grid)"
          className="opacity-40"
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
              stroke="currentColor"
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
                  stroke="currentColor"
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
                fill={n.size === 'lg' ? 'currentColor' : 'var(--color-background)'}
                stroke="currentColor"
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
        className="absolute top-2 right-0 flex items-center gap-x-1.5 border border-foreground bg-background px-2 py-1 font-mono text-[10px]"
      >
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-foreground" />
        v14 · live
      </motion.div>
    </div>
  );
};

export default HeroGraph;
