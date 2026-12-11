import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { SmartImage } from '../UI/SmartImage';
import { AnimatedCounter } from '../UI/AnimatedCounter';
import { useAuth } from '../../context/AuthContext';
import { DURATION_BASE, EASE_EDITORIAL, VIEWPORT_ONCE } from '../../utils/motion';

export function CategoryCard({
  category,
  index = 0,
  aspectClass = 'aspect-[4/5] sm:aspect-[5/6]',
}) {
  const { isAuthenticated } = useAuth();
  const to = isAuthenticated
    ? `/app/discover?category=${encodeURIComponent(category.slug)}`
    : '/login';

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: DURATION_BASE, delay: Math.min(index * 0.05, 0.25), ease: EASE_EDITORIAL }}
    >
      <Link
        to={to}
        className={`group vybe-card-interactive relative block ${aspectClass} rounded-2xl overflow-hidden bg-plum-card border border-white/10 hover:border-crimson focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson`}
      >
        <SmartImage
          src={category.image}
          alt={category.name}
          className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1B1B1D] via-[#1B1B1D]/45 to-transparent" />

        <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-charcoal/70 backdrop-blur-md border border-white/20 flex items-center justify-center text-white group-hover:bg-crimson group-hover:border-crimson transition-colors duration-300">
          <ArrowUpRight className="w-4 h-4 vybe-arrow-tr" />
        </div>

        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
          <span className="inline-block text-[11px] font-mono uppercase tracking-[0.18em] text-crimson-bright mb-1.5">
            <AnimatedCounter target={category.eventCount} duration={540} /> Events
          </span>
          <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
            {category.name}
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-ink-secondary line-clamp-2 transition-colors duration-200 group-hover:text-white/90">
            {category.tagline}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}
