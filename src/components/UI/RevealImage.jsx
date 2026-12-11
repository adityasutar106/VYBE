import { motion, useReducedMotion } from 'framer-motion';
import { SmartImage } from './SmartImage';
import { EASE_EDITORIAL } from '../../utils/motion';

/**
 * Editorial masked photographic reveal with subtle scale settle.
 */
export function RevealImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  eager = false,
  delay = 0,
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return (
      <div className={`overflow-hidden ${className}`}>
        <SmartImage src={src} alt={alt} eager={eager} className={`w-full h-full ${imgClassName}`} />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ clipPath: 'inset(10% 0% 0% 0%)', opacity: 0.7 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.85, delay, ease: EASE_EDITORIAL }}
      className={`overflow-hidden ${className}`}
    >
      <motion.div
        initial={{ scale: 1.08 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.05, delay, ease: EASE_EDITORIAL }}
        className="w-full h-full"
      >
        <SmartImage src={src} alt={alt} eager={eager} className={`w-full h-full ${imgClassName}`} />
      </motion.div>
    </motion.div>
  );
}
