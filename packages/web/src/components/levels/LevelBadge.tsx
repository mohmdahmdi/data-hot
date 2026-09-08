'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { LEVEL_BADGE_IMAGES } from '@/assets/svg/levels';
import { getLevelInfo } from '@/data/levels';

export type LevelBadgeSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

const SIZE_PX: Record<LevelBadgeSize, number> = {
  xs: 28,
  sm: 40,
  md: 64,
  lg: 96,
  xl: 152,
};

type Tier = 'novice' | 'explorer' | 'guardian' | 'master' | 'legendary';

function getTier(level: number): Tier {
  if (level <= 1) return 'novice';
  if (level <= 3) return 'explorer';
  if (level <= 6) return 'guardian';
  if (level <= 9) return 'master';
  return 'legendary';
}

// Brand palette is strictly black / white / gray — "epic" is built from ring
// count, a brushed-metal sweep, and motion instead of hue.
const METAL_SWEEP =
  'conic-gradient(from 0deg, #000 0%, #9ca3af 14%, #fff 28%, #9ca3af 42%, #000 56%, #9ca3af 70%, #fff 84%, #000 100%)';

type Props = {
  /** 0-indexed reputation level (0 = Data Novice ... 11 = Data God) */
  level: number;
  size?: LevelBadgeSize;
  /** Small rank chip in the corner showing the 1-indexed level number */
  showRank?: boolean;
  /** Disable rotation/pulse/shimmer (e.g. dense lists) — badge stays tier-styled but static */
  animated?: boolean;
  className?: string;
};

/**
 * Circular "medallion" for a reputation level badge, grayscale only. Presentation
 * escalates purely via rings/glow/motion by tier:
 * novice (hairline ring) -> explorer (solid ring + soft shadow) -> guardian (static
 * brushed-metal ring) -> master (rotating metal ring + pulse) -> legendary (rotating
 * metal ring + pulse + rim halo + shimmer sweep across the face).
 */
const LevelBadge = ({ level, size = 'md', showRank = true, animated = true, className }: Props) => {
  const reduceMotion = useReducedMotion();
  const spin = animated && !reduceMotion;

  const clampedLevel = Math.min(Math.max(level, 0), LEVEL_BADGE_IMAGES.length - 1);
  const info = getLevelInfo(clampedLevel);
  const badgeSrc = LEVEL_BADGE_IMAGES[clampedLevel]?.src;
  const tier = getTier(clampedLevel);

  const px = SIZE_PX[size];
  const ring = Math.max(2, Math.round(px * 0.055));
  const imgInset = tier === 'novice' ? ring : ring * 1.7;

  return (
    <div
      className={`relative inline-flex items-center justify-center flex-shrink-0 ${className ?? ''}`}
      style={{ width: px, height: px }}
      title={`Level ${clampedLevel + 1} · ${info.title}`}
    >
      {/* ambient shadow, explorer+ */}
      {tier !== 'novice' && (
        <div
          className="absolute inset-0 rounded-full"
          style={{ boxShadow: `0 ${px * 0.05}px ${px * 0.18}px rgba(0,0,0,${tier === 'explorer' ? 0.18 : 0.28})` }}
        />
      )}

      {/* soft ambient glow, guardian+ */}
      {(tier === 'guardian' || tier === 'master' || tier === 'legendary') && (
        <div
          className="absolute inset-0 rounded-full bg-foreground"
          style={{ filter: `blur(${px * 0.22}px)`, opacity: tier === 'guardian' ? 0.14 : 0.22 }}
        />
      )}

      {/* pulsing halo, master+legendary */}
      {(tier === 'master' || tier === 'legendary') && spin && (
        <motion.div
          className="absolute inset-0 rounded-full bg-surface"
          animate={{ opacity: [0.08, 0.28, 0.08], scale: [1, 1.14, 1] }}
          transition={{
            duration: tier === 'legendary' ? 2.2 : 3,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{ boxShadow: `0 0 ${px * 0.3}px ${px * 0.08}px rgba(255,255,255,0.5)` }}
        />
      )}

      {/* ring layer */}
      {tier === 'novice' && (
        <div
          className="absolute inset-0 rounded-full border"
          style={{ borderWidth: ring, borderColor: '#e5e5e5' }}
        />
      )}

      {tier === 'explorer' && (
        <div
          className="absolute inset-0 rounded-full"
          style={{ boxShadow: `0 0 0 ${ring}px #737373` }}
        />
      )}

      {tier === 'guardian' && (
        <div className="absolute inset-0 rounded-full" style={{ background: METAL_SWEEP }} />
      )}

      {(tier === 'master' || tier === 'legendary') &&
        (spin ? (
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{ background: METAL_SWEEP }}
            animate={{ rotate: 360 }}
            transition={{
              duration: tier === 'legendary' ? 6 : 9,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        ) : (
          <div className="absolute inset-0 rounded-full" style={{ background: METAL_SWEEP }} />
        ))}

      {/* legendary rim halo accent */}
      {tier === 'legendary' && (
        <div
          className="absolute rounded-full pointer-events-none"
          style={{ inset: -ring * 0.7, border: '1px solid rgba(255,255,255,0.55)' }}
        />
      )}

      {/* medallion face */}
      <div
        className="absolute rounded-full bg-surface overflow-hidden shadow-inner"
        style={{ inset: imgInset }}
      >
        {badgeSrc && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={badgeSrc}
            alt={`${info.title} badge`}
            className="w-full h-full object-cover dark:invert"
            draggable={false}
          />
        )}

        {/* shimmer sweep, legendary only */}
        {tier === 'legendary' && spin && (
          <motion.div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(115deg, transparent 30%, rgba(255,255,255,0.75) 48%, transparent 66%)',
            }}
            animate={{ x: ['-120%', '120%'] }}
            transition={{ duration: 2.6, repeat: Infinity, repeatDelay: 1.2, ease: 'easeInOut' }}
          />
        )}
      </div>

      {showRank && (
        <span
          className="absolute -bottom-0.5 -right-0.5 flex items-center justify-center rounded-full bg-foreground text-background font-jetbrains font-medium leading-none"
          style={{
            width: Math.max(14, px * 0.32),
            height: Math.max(14, px * 0.32),
            fontSize: Math.max(8, px * 0.16),
            border: '2px solid white',
          }}
        >
          {clampedLevel + 1}
        </span>
      )}
    </div>
  );
};

export default LevelBadge;
