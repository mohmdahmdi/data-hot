'use client';

import { motion, useReducedMotion } from 'framer-motion';

// Deterministic star positions (not random) so server/client render match with no hydration flicker.
const STARS = Array.from({ length: 60 }, (_, i) => {
  const x = (i * 53.7) % 100;
  const y = (i * 31.3 + i * i * 0.7) % 100;
  const size = 1 + ((i * 7) % 3);
  const delay = (i % 10) * 0.3;
  const duration = 2.5 + (i % 5) * 0.6;
  return { x, y, size, delay, duration };
});

const StarField = () => {
  const reduceMotion = useReducedMotion();

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {STARS.map((star, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full bg-white"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
          }}
          animate={reduceMotion ? undefined : { opacity: [0.15, 0.9, 0.15] }}
          transition={{
            duration: star.duration,
            delay: star.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
};

export default StarField;
