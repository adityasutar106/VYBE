import { motion, useReducedMotion } from 'framer-motion';

const BAR_PRESETS = {
  sm: [
    { min: 0.35, max: 0.72, dur: 2.2, delay: 0, tone: 'bg-burgundy-light' },
    { min: 0.45, max: 0.95, dur: 1.95, delay: 0.22, tone: 'bg-crimson' },
    { min: 0.55, max: 1.0, dur: 2.4, delay: 0.4, tone: 'bg-crimson-bright' },
    { min: 0.4, max: 0.85, dur: 2.05, delay: 0.16, tone: 'bg-crimson' },
    { min: 0.3, max: 0.65, dur: 2.3, delay: 0.34, tone: 'bg-burgundy-light' },
  ],
  md: [
    { min: 0.28, max: 0.58, dur: 2.4, delay: 0, tone: 'bg-burgundy-light' },
    { min: 0.42, max: 0.82, dur: 2.0, delay: 0.18, tone: 'bg-crimson' },
    { min: 0.5, max: 0.96, dur: 2.25, delay: 0.36, tone: 'bg-crimson-bright' },
    { min: 0.36, max: 0.74, dur: 2.1, delay: 0.52, tone: 'bg-burgundy-light' },
    { min: 0.58, max: 1.0, dur: 2.5, delay: 0.12, tone: 'bg-crimson-bright' },
    { min: 0.4, max: 0.86, dur: 2.15, delay: 0.3, tone: 'bg-crimson' },
    { min: 0.46, max: 0.78, dur: 2.35, delay: 0.46, tone: 'bg-burgundy-light' },
    { min: 0.32, max: 0.68, dur: 2.05, delay: 0.24, tone: 'bg-crimson' },
    { min: 0.25, max: 0.52, dur: 2.45, delay: 0.08, tone: 'bg-burgundy-light' },
  ],
};

/**
 * Calm rhythmic crimson & burgundy soundwave motif.
 * Uses GPU-only scaleY transforms and renders a balanced static state for reduced motion.
 */
export function VybeSoundwave({ size = 'md', className = '' }) {
  const prefersReduced = useReducedMotion();
  const bars = BAR_PRESETS[size] || BAR_PRESETS.md;
  const containerHeight = size === 'sm' ? 'h-3.5 gap-[2.5px]' : 'h-5 gap-[3px]';
  const barWidth = size === 'sm' ? 'w-[2px]' : 'w-[2.5px]';

  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center ${containerHeight} ${className}`}
    >
      {bars.map((bar, idx) => (
        <motion.span
          key={idx}
          className={`${barWidth} h-full rounded-full ${bar.tone} origin-center`}
          initial={{ scaleY: (bar.min + bar.max) / 2 }}
          animate={
            prefersReduced
              ? { scaleY: (bar.min + bar.max) / 2 }
              : { scaleY: [bar.min, bar.max, bar.min] }
          }
          transition={
            prefersReduced
              ? undefined
              : {
                  duration: bar.dur,
                  delay: bar.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }
          }
        />
      ))}
    </span>
  );
}
