import { motion } from 'framer-motion';
import { DURATION_REVEAL, EASE_EDITORIAL, VIEWPORT_ONCE } from '../../utils/motion';

export function SectionHeader({
  title,
  description,
  align = 'left',
  action = null,
  className = '',
}) {
  const centered = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: DURATION_REVEAL, ease: EASE_EDITORIAL }}
      className={`flex flex-col ${
        centered
          ? 'items-center text-center max-w-3xl mx-auto'
          : 'md:flex-row md:items-end md:justify-between gap-6'
      } ${className}`}
    >
      <div className="max-w-2xl">
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.06] tracking-tight text-balance">
          {title}
        </h2>
        {description && (
          <p className="mt-4 text-base sm:text-lg text-ink-secondary leading-relaxed">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </motion.div>
  );
}
