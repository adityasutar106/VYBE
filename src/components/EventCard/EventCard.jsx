import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, Ticket, Info, Heart, ArrowUpRight } from 'lucide-react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import { SmartImage } from '../UI/SmartImage';
import { formatDate, formatPrice } from '../../utils/formatters';
import { useAppData } from '../../context/AppDataContext';
import { DURATION_BASE, EASE_EDITORIAL, VIEWPORT_ONCE } from '../../utils/motion';

export function EventCard({ event, mode = 'app', index = 0 }) {
  const { isEventSaved, toggleSavedEvent } = useAppData();
  const saved = isEventSaved(event.id);
  const prefersReduced = useReducedMotion();
  const tiltRef = useRef(null);

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const springTiltX = useSpring(tiltX, { stiffness: 220, damping: 24, mass: 0.5 });
  const springTiltY = useSpring(tiltY, { stiffness: 220, damping: 24, mass: 0.5 });

  const infoDestination = mode === 'preview' ? '/login' : `/app/events/${event.id}`;
  const ticketsDestination = mode === 'preview' ? '/login' : `/app/events/${event.id}#tickets`;

  const startingPrice = event.ticketTiers?.length
    ? Math.min(...event.ticketTiers.map((t) => t.price))
    : event.price;

  const totalSeatsLeft = event.ticketTiers?.reduce((sum, t) => sum + (t.available || 0), 0) ?? 0;

  const handleMouseMove = (e) => {
    if (prefersReduced || !tiltRef.current) return;
    if (typeof window !== 'undefined' && !window.matchMedia('(pointer: fine)').matches) return;

    const rect = tiltRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;

    tiltY.set(px * 6);
    tiltX.set(-py * 5);
  };

  const handleMouseLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: DURATION_BASE, delay: Math.min(index * 0.05, 0.22), ease: EASE_EDITORIAL }}
      style={{ perspective: 950 }}
      className="h-full"
    >
      <motion.article
        ref={tiltRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          prefersReduced
            ? undefined
            : {
                rotateX: springTiltX,
                rotateY: springTiltY,
                transformStyle: 'preserve-3d',
              }
        }
        className="group h-full relative flex flex-col rounded-2xl overflow-hidden bg-plum border border-edge hover:border-crimson/70 hover:-translate-y-1 hover:shadow-[0_16px_28px_rgba(0,0,0,0.38),0_0_20px_rgba(80,11,32,0.14)] transition-[transform,border-color,background-color,box-shadow] duration-300 ease-out will-change-transform"
      >
        {/* Clean Event Poster — stable aspect ratio with subtle depth scale inside frame */}
        <div className="relative aspect-[16/9] overflow-hidden bg-surface">
          <SmartImage
            src={event.image}
            alt={event.title}
            className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1B1B1D]/30 via-transparent to-transparent transition-opacity duration-300 group-hover:opacity-75" />

          {mode === 'app' && (
            <motion.button
              type="button"
              whileTap={{ scale: 0.86 }}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                toggleSavedEvent(event.id, event.title);
              }}
              aria-label={saved ? `Remove ${event.title} from saved` : `Save ${event.title}`}
              className={`vybe-btn-interactive absolute top-3.5 right-3.5 w-9 h-9 rounded-full border flex items-center justify-center ${
                saved
                  ? 'bg-crimson text-white border-crimson'
                  : 'bg-charcoal/80 text-white border-white/20 hover:border-white/50 hover:bg-charcoal'
              }`}
            >
              <Heart className={`w-4 h-4 transition-transform duration-200 ${saved ? 'fill-current scale-105' : ''}`} />
            </motion.button>
          )}
        </div>

        {/* Balanced Card Body */}
        <div className="p-4 flex-1 flex flex-col justify-between gap-3">
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
              <span className="inline-flex items-center gap-1.5 text-white font-medium whitespace-nowrap">
                <Calendar className="w-3.5 h-3.5 text-crimson-bright shrink-0" />
                <span>{formatDate(event.date)}</span>
              </span>
              <span className="max-w-[48%] truncate text-right text-ink-secondary transition-colors duration-200 group-hover:text-white/90">
                {event.category}
              </span>
            </div>

            <h3 className="font-display text-base sm:text-lg font-bold text-white leading-snug line-clamp-2 transition-colors duration-200">
              {event.title}
            </h3>

            <div className="flex items-center justify-between gap-3 text-xs text-ink-secondary transition-colors duration-200 group-hover:text-white/90">
              <span className="inline-flex items-center gap-1.5 min-w-0">
                <MapPin className="w-3.5 h-3.5 text-crimson-bright shrink-0" />
                <span className="truncate">
                  {event.venue}, {event.city}
                </span>
              </span>
              <span className="font-mono text-white font-semibold shrink-0 tabular-nums">
                From {formatPrice(startingPrice)}
              </span>
            </div>
          </div>

          {/* Consistent-Height Dual Action Bar */}
          <div className="pt-3 border-t border-white/10 space-y-1.5">
            <div className="grid grid-cols-2 gap-2">
              <Link
                to={ticketsDestination}
                state={
                  mode === 'preview'
                    ? { message: 'Sign in to choose ticket tiers and reserve passes.' }
                    : undefined
                }
                className="group/btn vybe-btn-interactive h-9 inline-flex items-center justify-center gap-1 px-2.5 rounded-full bg-crimson hover:bg-crimson-hover text-[11px] sm:text-xs font-semibold text-white"
              >
                <Ticket className="w-3.5 h-3.5 shrink-0" />
                <span>Tickets</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0 opacity-85 vybe-arrow-tr" />
              </Link>

              <Link
                to={infoDestination}
                state={
                  mode === 'preview'
                    ? { message: 'Sign in to explore full event details & schedule.' }
                    : undefined
                }
                className="group/btn vybe-btn-interactive h-9 inline-flex items-center justify-center gap-1 px-2 rounded-full border border-crimson text-[11px] sm:text-xs font-semibold text-white hover:bg-crimson/20"
              >
                <Info className="w-3.5 h-3.5 shrink-0" />
                <span>Event Info</span>
              </Link>
            </div>

            {mode === 'app' && (
              <p className="text-[10px] font-mono text-ink-secondary transition-colors duration-200 group-hover:text-white/85">
                {totalSeatsLeft} tickets remaining across tiers
              </p>
            )}
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}
