'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { FaSatelliteDish } from 'react-icons/fa';
import { CornerMarks } from '@/components/decorative/decorative';
import StarField from './StarField';
import { IncomingDataChannel } from '@/types/forms';

// Grayscale only — distinguished by lightness, not hue, matching the app's brand palette.
const PALETTE = [
  { from: '#171717', to: '#737373' },
  { from: '#404040', to: '#a3a3a3' },
  { from: '#000000', to: '#525252' },
  { from: '#262626', to: '#d4d4d4' },
  { from: '#525252', to: '#e5e5e5' },
  { from: '#0a0a0a', to: '#8a8a8a' },
];

const ChannelConstellation = ({ channels }: { channels: IncomingDataChannel[] }) => {
  const reduceMotion = useReducedMotion();
  const maxCount = Math.max(1, ...channels.map((c) => c.count));

  const HUB = { x: 50, y: 50 };
  const RADIUS = 38;

  return (
    <div className="relative h-[360px] w-full overflow-hidden bg-black">
      <CornerMarks tone="light" />
      <StarField />

      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        {channels.map((c, i) => {
          const angle = (i / Math.max(channels.length, 1)) * Math.PI * 2 - Math.PI / 2;
          const x = HUB.x + RADIUS * Math.cos(angle);
          const y = HUB.y + RADIUS * 0.55 * Math.sin(angle);
          return (
            <line
              key={c.channel}
              x1={HUB.x}
              y1={HUB.y}
              x2={x}
              y2={y}
              stroke="white"
              strokeOpacity={0.15}
              strokeWidth={0.3}
              strokeDasharray="1 1.5"
            />
          );
        })}
      </svg>

      {/* Hub */}
      <div
        className="absolute flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md"
        style={{ left: `${HUB.x}%`, top: `${HUB.y}%` }}
      >
        <FaSatelliteDish className="text-lg" />
      </div>

      {channels.length === 0 && (
        <p className="absolute left-1/2 top-1/2 -translate-x-1/2 translate-y-8 text-center text-xs text-white/40">
          No community channels tracked yet — tag a share link to see them appear here.
        </p>
      )}

      {channels.map((c, i) => {
        const angle = (i / Math.max(channels.length, 1)) * Math.PI * 2 - Math.PI / 2;
        const x = HUB.x + RADIUS * Math.cos(angle);
        const y = HUB.y + RADIUS * 0.55 * Math.sin(angle);
        const size = 40 + (c.count / maxCount) * 56;
        const palette = PALETTE[i % PALETTE.length];

        return (
          <motion.div
            key={c.channel}
            className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5"
            style={{ left: `${x}%`, top: `${y}%` }}
            animate={reduceMotion ? undefined : { y: [0, -6, 0] }}
            transition={{ duration: 4 + (i % 3), repeat: Infinity, ease: 'easeInOut' }}
          >
            <div
              className="flex items-center justify-center rounded-full text-center text-white shadow-lg"
              style={{
                width: size,
                height: size,
                background: `radial-gradient(circle at 35% 30%, ${palette.to}, ${palette.from})`,
                boxShadow: `0 0 24px 4px rgba(255,255,255,0.18)`,
              }}
            >
              <span className="font-jetbrains text-sm font-medium">{c.count}</span>
            </div>
            <span className="whitespace-nowrap rounded-full bg-black/50 px-2 py-0.5 text-[10px] tracking-wide text-white/80 backdrop-blur-sm">
              {c.channel}
            </span>
          </motion.div>
        );
      })}
    </div>
  );
};

export default ChannelConstellation;
