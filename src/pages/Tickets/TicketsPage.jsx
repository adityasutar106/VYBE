import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, MapPin, User, Info, ArrowUpRight, ChevronDown } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';
import { SmartImage } from '../../components/UI/SmartImage';
import { ApiErrorState } from '../../components/UI/ApiErrorState';
import { formatDate } from '../../utils/formatters';
import { EASE_EDITORIAL } from '../../utils/motion';

function DecorativeQrPlaceholder({ seed }) {
  const cells = Array.from({ length: 49 }, (_, i) => {
    const charCode = seed.charCodeAt(i % seed.length);
    const isCorner =
      (i % 7 < 2 && Math.floor(i / 7) < 2) ||
      (i % 7 > 4 && Math.floor(i / 7) < 2) ||
      (i % 7 < 2 && Math.floor(i / 7) > 4);
    return isCorner || (charCode + i * 7) % 3 === 0;
  });

  return (
    <div
      aria-label="Decorative QR visual placeholder"
      className="w-28 h-28 p-2.5 rounded-xl bg-white grid grid-cols-7 gap-0.5 shrink-0"
    >
      {cells.map((filled, idx) => (
        <div
          key={idx}
          className={`rounded-[1px] ${filled ? 'bg-charcoal' : 'bg-transparent'}`}
        />
      ))}
    </div>
  );
}

export function TicketsPage() {
  const { bookings, bookingsLoading, bookingsError, retryLoadBookings } = useAppData();
  const activePasses = bookings.filter((b) => b.bookingStatus !== 'Cancelled');
  const [expandedPassId, setExpandedPassId] = useState(null);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
            Digital Tickets
          </h1>
          <p className="text-sm text-ink-secondary mt-1">
            Your confirmed event tickets organized in clean digital ticket cards.
          </p>
        </div>

        <Link
          to="/app/discover"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-crimson hover:bg-crimson-hover text-white text-xs font-semibold transition-colors self-start sm:self-auto"
        >
          <span>Explore More Events</span>
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="p-4 rounded-2xl bg-plum-card border border-white/10 flex items-start gap-3">
        <Info className="w-4 h-4 text-crimson-bright shrink-0 mt-0.5" />
        <p className="text-xs text-ink-secondary">
          <span className="text-white font-semibold">Visual Pass Preview:</span> The QR-style
          pattern on each ticket card is a decorative visual placeholder for this frontend prototype
          and does not represent a scannable or valid venue entry credential.
        </p>
      </div>

      {bookingsError ? (
        <ApiErrorState title="Unable to load digital tickets" message={bookingsError} onRetry={retryLoadBookings} />
      ) : bookingsLoading ? (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <div className="h-72 rounded-3xl animate-pulse bg-surface-elevated" />
          <div className="h-72 rounded-3xl animate-pulse bg-surface-elevated" />
        </div>
      ) : activePasses.length === 0 ? (
        <div className="bg-plum-card border border-white/10 rounded-3xl p-12 text-center space-y-3">
          <p className="font-display text-xl font-bold text-white">No active digital tickets.</p>
          <p className="text-sm text-ink-secondary">
            Book an upcoming event to generate your digital ticket preview.
          </p>
          <Link
            to="/app/discover"
            className="inline-flex items-center gap-2 mt-2 px-5 py-2.5 rounded-full bg-crimson text-white text-xs font-semibold"
          >
            Browse Events
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {activePasses.map((pass, idx) => {
            const expanded = expandedPassId === pass.id;
            return (
              <motion.article
                key={pass.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: Math.min(idx * 0.07, 0.3), ease: EASE_EDITORIAL }}
                whileHover={{ y: -3 }}
                className="group vybe-card-interactive rounded-3xl overflow-hidden bg-plum border border-edge hover:border-crimson/70 flex flex-col"
              >
                <div className="relative h-40 overflow-hidden">
                  <SmartImage src={pass.image} alt={pass.eventTitle} className="w-full h-full transition-transform duration-500 group-hover:scale-[1.04]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#29252E]/90 via-[#29252E]/35 to-transparent" />
                  <div className="absolute top-4 left-5 right-5 flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-crimson text-white text-[11px] font-mono font-bold uppercase">
                      {pass.tierName}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-charcoal/80 backdrop-blur-md border border-white/15 text-[11px] font-mono text-white">
                      {pass.bookingStatus}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-5 right-5">
                    <p className="text-[11px] font-mono text-crimson-bright">{pass.eventCategory}</p>
                    <h2 className="font-display text-xl sm:text-2xl font-bold text-white truncate">
                      {pass.eventTitle}
                    </h2>
                  </div>
                </div>

                <div className="p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border-t border-dashed border-white/20">
                  <div className="space-y-3 flex-1 min-w-0">
                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div>
                        <span className="text-[10px] font-mono uppercase text-ink-secondary block">
                          Attendee
                        </span>
                        <span className="text-white font-semibold flex items-center gap-1.5 mt-0.5 truncate">
                          <User className="w-3.5 h-3.5 text-crimson-bright shrink-0" />
                          {pass.customerName}
                        </span>
                      </div>
                      <div>
                        <span className="text-[10px] font-mono uppercase text-ink-secondary block">
                          Booking ID
                        </span>
                        <span className="font-mono text-crimson-bright font-semibold mt-0.5 block">
                          {pass.id}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-1.5 text-xs text-ink-secondary">
                      <p className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-crimson-bright shrink-0" />
                        <span>
                          {formatDate(pass.eventDate)} · {pass.eventTime}
                        </span>
                      </p>
                      <p className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-ink-muted shrink-0" />
                        <span className="truncate">
                          {pass.venue}, {pass.location}
                        </span>
                      </p>
                    </div>

                    <div className="pt-2 flex items-center gap-2 flex-wrap">
                      <span className="px-2.5 py-1 rounded-md bg-charcoal/70 text-[11px] font-mono text-white">
                        {pass.quantity} {pass.quantity === 1 ? 'Ticket' : 'Tickets'}
                      </span>
                      <button
                        type="button"
                        onClick={() => setExpandedPassId(expanded ? null : pass.id)}
                        className="inline-flex items-center gap-1 text-[11px] font-mono text-crimson-bright hover:underline"
                      >
                        <span>{expanded ? 'Hide codes' : 'View ticket codes'}</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform ${expanded ? 'rotate-180' : ''}`}
                        />
                      </button>
                    </div>

                    {expanded && pass.ticketCodes?.length > 0 && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="pt-2 flex flex-wrap gap-1.5"
                      >
                        {pass.ticketCodes.map((code) => (
                          <span
                            key={code}
                            className="px-2 py-0.5 rounded bg-charcoal border border-white/15 text-[11px] font-mono text-ink-secondary"
                          >
                            {code}
                          </span>
                        ))}
                      </motion.div>
                    )}
                  </div>

                  <div className="flex flex-col items-center gap-1.5 self-center sm:self-auto">
                    <DecorativeQrPlaceholder seed={pass.id} />
                    <span className="text-[10px] font-mono uppercase tracking-wider text-ink-secondary">
                      Visual Placeholder
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      )}
    </div>
  );
}
