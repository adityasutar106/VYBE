import { motion, useReducedMotion } from 'framer-motion';
import { SmartImage } from './SmartImage';
import { DURATION_MEDIA, EASE_EDITORIAL, VIEWPORT_ONCE } from '../../utils/motion';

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
  motionStyle = 'detail',
}) {
  const prefersReduced = useReducedMotion();
  const motionClass = motionStyle === 'cinematic'
    ? 'vybe-image-cinematic'
    : motionStyle === 'detail-left'
      ? 'vybe-image-detail-left'
      : motionStyle === 'detail-right'
        ? 'vybe-image-detail-right'
        : 'vybe-image-detail';

  return (
    <motion.div
      initial={prefersReduced ? false : { clipPath: 'inset(8% 0% 0% 0%)', opacity: 0.78 }}
      whileInView={prefersReduced ? undefined : { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: DURATION_MEDIA, delay, ease: EASE_EDITORIAL }}
      className={`vybe-photo-frame group/photo overflow-hidden ${className}`}
    >
      <motion.div
        initial={prefersReduced ? false : { scale: 1.06 }}
        whileInView={prefersReduced ? undefined : { scale: 1 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: DURATION_MEDIA, delay, ease: EASE_EDITORIAL }}
        className="w-full h-full will-change-transform"
      >
        <SmartImage
          src={src}
          alt={alt}
          eager={eager}
          className={`w-full h-full ${motionClass} ${imgClassName}`}
        />
      </motion.div>
    </motion.div>
  );
}
