import { useRef, useState } from 'react';
import { Calendar, MapPin, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import { VybeSoundwave } from './VybeSoundwave';
import { EASE_EDITORIAL } from '../../utils/motion';
import { formatDate } from '../../utils/formatters';

/**
 * Signature 3D Floating Event Pass for the VYBE Hero section.
 * Emerges gently toward the viewer on entrance, supports subtle interactive
 * 3D cursor perspective on desktop fine pointers, and sweeps a restrained
 * crimson specular sheen across the pass face.
 */
export function HeroTicket3D({ ready = true, featuredEvent = null, onExplore }) {
  const cardRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const [isHovered, setIsHovered] = useState(false);

  const rotateX = useMotionValue(5);
  const rotateY = useMotionValue(-9);

  const springX = useSpring(rotateX, { stiffness: 160, damping: 22, mass: 0.6 });
  const springY = useSpring(rotateY, { stiffness: 160, damping: 22, mass: 0.6 });

  const eventTitle = featuredEvent?.title || 'Electric Nights Music Festival';
  const eventVenue = featuredEvent
    ? `${featuredEvent.venue}, ${featuredEvent.city}`
    : 'Mahalaxmi Racecourse, Mumbai';
  const eventDate = featuredEvent?.date ? formatDate(featuredEvent.date) : '19 Dec 2026';

  const handleMouseMove = (e) => {
    if (prefersReduced || !cardRef.current) return;
    if (typeof window !== 'undefined' && !window.matchMedia('(pointer: fine)').matches) return;

    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;

    rotateY.set(-6 + px * 16);
    rotateX.set(4 - py * 12);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    rotateX.set(5);
    rotateY.set(-9);
  };

  return (
    <motion.div
      initial={
        prefersReduced
          ? false
          : { opacity: 0, y: 26, scale: 0.9, rotateX: 14, rotateY: -20 }
      }
      animate={
        ready
          ? { opacity: 1, y: 0, scale: 1, rotateX: 0, rotateY: 0 }
          : { opacity: 0, y: 26, scale: 0.9 }
      }
      transition={{ duration: 0.68, delay: 0.14, ease: EASE_EDITORIAL }}
      style={{ perspective: 1200 }}
      className="relative w-full max-w-[390px] sm:max-w-[430px] mx-auto select-none"
    >
      {/* Gentle idle float wrapper */}
      <motion.div
        animate={
          prefersReduced || isHovered
            ? { y: 0 }
            : { y: [0, -7, 0] }
        }
        transition={
          prefersReduced || isHovered
            ? { duration: 0.3 }
            : { duration: 5.2, repeat: Infinity, ease: 'easeInOut' }
        }
      >
        <motion.div
          ref={cardRef}
          onMouseEnter={() => setIsHovered(true)}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onClick={onExplore}
          role="button"
          tabIndex={0}
          aria-label={`Featured pass preview for ${eventTitle}. Jump to upcoming events.`}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onExplore?.();
            }
          }}
          style={
            prefersReduced
              ? undefined
              : {
                  rotateX: springX,
                  rotateY: springY,
                  transformStyle: 'preserve-3d',
                }
          }
          className="group relative cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson rounded-3xl"
        >
          {/* Physical Card Backplate Depth Layer */}
          <div
            aria-hidden="true"
            style={{ transform: 'translateZ(-14px) translateY(8px) translateX(6px)' }}
            className="absolute inset-0 rounded-3xl bg-[#131215] border border-white/10 shadow-[0_28px_55px_rgba(0,0,0,0.65)]"
          />

          {/* Primary Physical Event Pass Face */}
          <div className="relative rounded-3xl overflow-hidden bg-[#221F26] border border-[#3E3743] shadow-[0_22px_45px_rgba(0,0,0,0.55)]">
            {/* Restrained Crimson Light Sweep */}
            {!prefersReduced && (
              <div
                aria-hidden="true"
                className="vybe-crimson-sweep pointer-events-none absolute inset-y-0 -left-1/2 w-[85%] z-20"
              />
            )}

            {/* Top Burgundy Metallic Band */}
            <div className="relative px-6 pt-5 pb-4 bg-gradient-to-r from-[#500B20] via-[#3A0C1D] to-[#29252E] border-b border-white/10 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-crimson text-white flex items-center justify-center">
                  <svg
                    viewBox="0 0 24 24"
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                  >
                    <path d="M4 6l8 13L20 6" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="12" cy="6" r="1.75" fill="currentColor" stroke="none" />
                  </svg>
                </div>
                <div>
                  <span className="font-display text-sm font-bold tracking-tight text-white block leading-none">
                    VYBE<span className="text-crimson-bright">.</span>
                  </span>
                  <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-ink-secondary">
                    All-Access Pass
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <VybeSoundwave size="sm" />
                <span className="px-2.5 py-0.5 rounded-full bg-charcoal/80 border border-white/15 text-[10px] font-mono uppercase tracking-wider text-white">
                  VIP · 2026
                </span>
              </div>
            </div>

            {/* Pass Content Core (lifted slightly in 3D space) */}
            <div
              style={prefersReduced ? undefined : { transform: 'translateZ(12px)' }}
              className="px-6 py-5 space-y-5"
            >
              <div>
                <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.18em] text-crimson-bright mb-1.5">
                  <span>Featured Stage</span>
                  <span>Sec A · Row 01</span>
                </div>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-white leading-tight line-clamp-2">
                  {eventTitle}
                </h2>
              </div>

              <div className="space-y-2 text-xs text-ink-secondary">
                <p className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-crimson-bright shrink-0" />
                  <span>{eventDate} · Gates 17:00 IST</span>
                </p>
                <p className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-crimson-bright shrink-0" />
                  <span className="truncate">{eventVenue}</span>
                </p>
              </div>
            </div>

            {/* Ticket Perforation Line + Side Cutout Notches */}
            <div className="relative flex items-center px-6">
              <span
                aria-hidden="true"
                className="absolute -left-3 w-6 h-6 rounded-full bg-[#1B1B1D] border-r border-[#3E3743]"
              />
              <div className="w-full border-t border-dashed border-white/20" />
              <span
                aria-hidden="true"
                className="absolute -right-3 w-6 h-6 rounded-full bg-[#1B1B1D] border-l border-[#3E3743]"
              />
            </div>

            {/* Ticket Stub Footer with Serial & Micro-Interaction */}
            <div className="px-6 py-4 bg-[#1C1A20] flex items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-ink-secondary">
                  <ShieldCheck className="w-3.5 h-3.5 text-crimson-bright" />
                  <span>Verified Pass Preview</span>
                </div>
                <p className="font-mono text-xs font-semibold tracking-[0.14em] text-white">
                  VYB-2026-8492
                </p>
              </div>

              <div className="flex items-center gap-3">
                {/* Clean Monochrome Micro-Barcode */}
                <div aria-hidden="true" className="hidden sm:flex items-center gap-[2px] h-7 opacity-75">
                  {[2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 1, 3, 1].map((w, i) => (
                    <span
                      key={i}
                      style={{ width: `${w}px` }}
                      className="h-full bg-white/80 rounded-[0.5px]"
                    />
                  ))}
                </div>
                <span className="w-8 h-8 rounded-full bg-crimson group-hover:bg-crimson-hover text-white flex items-center justify-center transition-colors">
                  <ArrowUpRight className="w-4 h-4 vybe-arrow-tr" />
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
