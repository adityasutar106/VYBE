import { motion } from 'framer-motion';
import { EASE_EDITORIAL } from '../../utils/motion';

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
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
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
