import { Link } from 'react-router-dom';
import { Calendar, MapPin, Ticket, Info, Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import { SmartImage } from '../UI/SmartImage';
import { formatDate, formatPrice } from '../../utils/formatters';
import { useAppData } from '../../context/AppDataContext';
import { EASE_EDITORIAL } from '../../utils/motion';

export function EventCard({ event, mode = 'app', index = 0 }) {
  const { isEventSaved, toggleSavedEvent } = useAppData();
  const saved = isEventSaved(event.id);

  const infoDestination = mode === 'preview' ? '/login' : `/app/events/${event.id}`;
  const ticketsDestination = mode === 'preview' ? '/login' : `/app/events/${event.id}#tickets`;

  const startingPrice = event.ticketTiers?.length
    ? Math.min(...event.ticketTiers.map((t) => t.price))
    : event.price;

  const totalSeatsLeft = event.ticketTiers?.reduce((sum, t) => sum + (t.available || 0), 0) ?? 0;

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.25), ease: EASE_EDITORIAL }}
      className="group relative flex flex-col rounded-2xl overflow-hidden bg-plum border border-edge hover:border-crimson/70 hover:-translate-y-0.5 transition-all duration-300"
    >
      {/* Clean Event Poster — no heavy gradient overlays */}
      <div className="relative aspect-[16/10] overflow-hidden bg-surface">
        <SmartImage
          src={event.image}
          alt={event.title}
          className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1B1B1D]/30 via-transparent to-transparent" />

        {mode === 'app' && (
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleSavedEvent(event.id, event.title);
            }}
            aria-label={saved ? `Remove ${event.title} from saved` : `Save ${event.title}`}
            className={`absolute top-3.5 right-3.5 w-9 h-9 rounded-full border flex items-center justify-center transition-colors ${
              saved
                ? 'bg-crimson text-white border-crimson'
                : 'bg-charcoal/80 text-white border-white/20 hover:border-white/50'
            }`}
          >
            <Heart className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
          </button>
        )}
      </div>

      {/* Balanced Card Body */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-3 text-xs font-mono">
            <span className="inline-flex items-center gap-1.5 text-white font-medium">
              <Calendar className="w-3.5 h-3.5 text-crimson-bright shrink-0" />
              <span>{formatDate(event.date)}</span>
            </span>
            <span className="text-ink-secondary">{event.category}</span>
          </div>

          <h3 className="font-display text-xl sm:text-2xl font-bold text-white leading-snug line-clamp-1">
            {event.title}
          </h3>

          <div className="flex items-center justify-between gap-4 text-xs sm:text-sm text-ink-secondary">
            <span className="inline-flex items-center gap-1.5 min-w-0">
              <MapPin className="w-3.5 h-3.5 text-crimson-bright shrink-0" />
              <span className="truncate">
                {event.venue}, {event.city}
              </span>
            </span>
            <span className="font-mono text-white font-semibold shrink-0">
              From {formatPrice(startingPrice)}
            </span>
          </div>
        </div>

        {/* Consistent-Height Dual Action Bar */}
        <div className="pt-4 border-t border-white/10 space-y-2.5">
          <div className="grid grid-cols-2 gap-3">
            <Link
              to={ticketsDestination}
              state={
                mode === 'preview'
                  ? { message: 'Sign in to choose ticket tiers and reserve passes.' }
                  : undefined
              }
              className="h-11 inline-flex items-center justify-center gap-1.5 px-4 rounded-full bg-crimson hover:bg-crimson-hover text-white text-xs sm:text-sm font-semibold transition-colors"
            >
              <Ticket className="w-3.5 h-3.5 shrink-0" />
              <span>Tickets</span>
            </Link>

            <Link
              to={infoDestination}
              state={
                mode === 'preview'
                  ? { message: 'Sign in to explore full event details & schedule.' }
                  : undefined
              }
              className="h-11 inline-flex items-center justify-center gap-1.5 px-4 rounded-full border border-crimson text-white hover:bg-crimson/20 text-xs sm:text-sm font-semibold transition-colors"
            >
              <Info className="w-3.5 h-3.5 shrink-0" />
              <span>Event Info</span>
            </Link>
          </div>

          {mode === 'app' && (
            <p className="text-[11px] font-mono text-ink-secondary">
              {totalSeatsLeft} tickets remaining across tiers
            </p>
          )}
        </div>
      </div>
    </motion.article>
  );
}
