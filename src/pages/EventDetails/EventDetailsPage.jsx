import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  Heart,
  ShieldCheck,
  Check,
  Minus,
  Plus,
  ArrowRight,
  Building2,
  Users,
  Ticket,
} from 'lucide-react';
import { eventService } from '../../services/eventService';
import { useAppData } from '../../context/AppDataContext';
import { SmartImage } from '../../components/UI/SmartImage';
import { EventCard } from '../../components/EventCard/EventCard';
import { ApiErrorState } from '../../components/UI/ApiErrorState';
import { formatDate, formatPrice } from '../../utils/formatters';
import { EASE_EDITORIAL } from '../../utils/motion';

function getTierClassification(tierName = '', index = 0) {
  const lower = tierName.toLowerCase();
  if (lower.includes('backstage') || lower.includes('vip') || lower.includes('patron') || lower.includes('chef')) {
    return 'VIP Experience';
  }
  if (lower.includes('pro') || lower.includes('front') || lower.includes('booth') || lower.includes('table') || lower.includes('nocturne') || index === 1) {
    return 'Premium Tier';
  }
  return 'General Admission';
}

export function EventDetailsPage() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { isEventSaved, toggleSavedEvent, setBookingDraft } = useAppData();

  const [event, setEvent] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [retryTick, setRetryTick] = useState(0);
  const [selectedTierId, setSelectedTierId] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setLoadError('');
    eventService
      .getEventById(id)
      .then(async (found) => {
        if (!active) return;
        setEvent(found);
        if (found) {
          setSelectedTierId(found.ticketTiers?.[0]?.id || '');
          setQuantity(1);
          const rel = await eventService.getRelatedEvents(found.id, found.category, 2);
          if (active) setRelated(rel);
        }
        setLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        setLoadError(err.message || 'Unable to load event details.');
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id, retryTick]);

  useEffect(() => {
    if (!loading && location.hash === '#tickets') {
      document.getElementById('tickets')?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [loading, location.hash]);

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-80 rounded-3xl bg-plum-card" />
        <div className="h-40 rounded-2xl bg-plum-card" />
      </div>
    );
  }

  if (loadError) {
    return (
      <ApiErrorState
        title="Could not load event"
        message={loadError}
        onRetry={() => setRetryTick((t) => t + 1)}
      />
    );
  }

  if (!event) {
    return (
      <div className="vybe-panel rounded-3xl p-12 text-center space-y-4">
        <h1 className="font-display text-2xl font-bold text-white">Event not found</h1>
        <p className="text-sm text-ink-secondary">
          The requested event could not be located in the current catalog.
        </p>
        <Link
          to="/app/discover"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-crimson text-white text-sm font-semibold"
        >
          Back to Discover
        </Link>
      </div>
    );
  }

  const saved = isEventSaved(event.id);
  const selectedTier =
    event.ticketTiers.find((t) => t.id === selectedTierId) || event.ticketTiers[0];
  const subtotal = (selectedTier?.price || 0) * quantity;
  const estimatedFee = Math.round(subtotal * 0.06);
  const totalWithFee = subtotal + estimatedFee;

  const handleProceedToBooking = () => {
    setBookingDraft({
      eventId: event.id,
      tierId: selectedTier.id,
      quantity,
    });
    navigate('/app/booking');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
      className="space-y-10"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-4">
        <Link
          to="/app/discover"
          className="inline-flex items-center gap-2 text-sm text-ink-secondary hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Discover Events</span>
        </Link>

        <button
          type="button"
          onClick={() => toggleSavedEvent(event.id, event.title)}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-semibold transition-colors ${
            saved
              ? 'bg-crimson text-white border-crimson'
              : 'bg-plum-card text-white border-white/15 hover:border-crimson'
          }`}
        >
          <Heart className={`w-3.5 h-3.5 ${saved ? 'fill-current' : ''}`} />
          <span>{saved ? 'Saved' : 'Save Event'}</span>
        </button>
      </div>

      {/* Large Cinematic Event Banner with Spotlight Reveal */}
      <motion.div
        initial={{ opacity: 0.72, clipPath: 'circle(24% at 50% 42%)' }}
        animate={{ opacity: 1, clipPath: 'circle(135% at 50% 42%)' }}
        transition={{ duration: 0.68, ease: EASE_EDITORIAL }}
        className="vybe-photo-frame relative rounded-3xl overflow-hidden border border-white/15 min-h-[340px] sm:min-h-[430px] flex items-end"
      >
        <motion.div
          initial={{ scale: 1.07 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.72, ease: EASE_EDITORIAL }}
          className="absolute inset-0 will-change-transform"
        >
          <SmartImage
            src={event.bannerImage || event.image}
            alt={event.title}
            eager
            className="w-full h-full vybe-image-cinematic"
          />
        </motion.div>
        {/* Subtle Stage Spotlight Cone */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0.7 }}
          animate={{ opacity: 0.25 }}
          transition={{ duration: 0.9, ease: EASE_EDITORIAL }}
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 65% 55% at 50% 25%, rgba(255,255,255,0.14) 0%, rgba(165,0,50,0.08) 45%, transparent 78%)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1B1B1D] via-[#1B1B1D]/60 to-transparent" />

        <div className="relative z-10 p-6 sm:p-10 w-full">
          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            <span className="px-3.5 py-1 rounded-full bg-crimson text-white text-xs font-mono font-semibold uppercase">
              {event.category}
            </span>
            {event.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full bg-charcoal/75 backdrop-blur-md border border-white/15 text-xs text-ink-secondary"
              >
                {tag}
              </span>
            ))}
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-white leading-tight max-w-4xl">
            {event.title}
          </h1>
          <p className="mt-2.5 text-base sm:text-lg text-ink-secondary max-w-2xl">
            {event.subtitle}
          </p>
        </div>
      </motion.div>

      {/* Main Content + Ticket Pricing & Sticky Booking Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Event Info + Ticket Tiers Selection */}
        <div className="lg:col-span-7 space-y-8">
          {/* Quick Meta */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-plum-card border border-white/10 rounded-2xl p-4">
              <div className="flex items-center gap-2 text-xs font-mono uppercase text-crimson-bright">
                <Calendar className="w-3.5 h-3.5" />
                <span>Date</span>
              </div>
              <p className="mt-1.5 font-display text-base font-bold text-white">
                {formatDate(event.date)}
              </p>
            </div>
            <div className="bg-plum-card border border-white/10 rounded-2xl p-4">
              <div className="flex items-center gap-2 text-xs font-mono uppercase text-crimson-bright">
                <Clock className="w-3.5 h-3.5" />
                <span>Schedule</span>
              </div>
              <p className="mt-1.5 font-display text-base font-bold text-white">{event.time}</p>
            </div>
            <div className="bg-plum-card border border-white/10 rounded-2xl p-4">
              <div className="flex items-center gap-2 text-xs font-mono uppercase text-crimson-bright">
                <MapPin className="w-3.5 h-3.5" />
                <span>Venue</span>
              </div>
              <p className="mt-1.5 font-display text-base font-bold text-white truncate">
                {event.venue}
              </p>
            </div>
          </div>

          {/* Ticket Tiers Selection Section */}
          <section id="tickets" className="space-y-4 scroll-mt-24">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-2xl font-bold text-white">
                  Select Ticket Tier
                </h2>
                <p className="text-sm text-ink-secondary mt-0.5">
                  Choose between General Admission, Premium, or VIP access.
                </p>
              </div>
              <Ticket className="w-5 h-5 text-crimson-bright shrink-0" />
            </div>

            <div className="space-y-4" role="radiogroup" aria-label="Ticket tiers">
              {event.ticketTiers.map((tier, idx) => {
                const active = tier.id === selectedTier?.id;
                const classification = getTierClassification(tier.name, idx);
                const lowStock = tier.available <= 30;

                return (
                  <motion.button
                    key={tier.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => setSelectedTierId(tier.id)}
                    className={`w-full text-left p-5 sm:p-6 rounded-2xl border-2 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(80,11,32,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson ${
                      active
                        ? 'bg-burgundy/65 border-crimson'
                        : 'bg-plum border-edge hover:border-white/30'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                              active ? 'border-white bg-crimson text-white' : 'border-white/35'
                            }`}
                          >
                            {active && <Check className="w-3 h-3 stroke-[3]" />}
                          </span>
                          <span className="text-[11px] font-mono uppercase tracking-wider text-ink-secondary">
                            {classification}
                          </span>
                          {active && (
                            <span className="px-2 py-0.5 rounded-full bg-crimson text-white text-[10px] font-mono uppercase">
                              Selected
                            </span>
                          )}
                        </div>
                        <h3 className="font-display text-xl font-bold text-white pl-7">
                          {tier.name}
                        </h3>
                      </div>

                      <div className="sm:text-right pl-7 sm:pl-0">
                        <span className="font-display text-2xl font-bold text-crimson-bright block">
                          {formatPrice(tier.price)}
                        </span>
                        <span
                          className={`text-xs font-mono ${
                            lowStock ? 'text-white font-semibold' : 'text-ink-secondary'
                          }`}
                        >
                          {tier.available} tickets left
                        </span>
                      </div>
                    </div>

                    <ul className="mt-4 pl-7 grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {tier.perks.map((perk) => (
                        <li key={perk} className="text-xs sm:text-sm text-ink-secondary flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-crimson-bright shrink-0 mt-0.5" />
                          <span>{perk}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.button>
                );
              })}
            </div>
          </section>

          {/* About & Highlights */}
          <div className="bg-plum-card border border-white/10 rounded-2xl p-6 sm:p-8 space-y-5">
            <div>
              <h2 className="font-display text-xl font-bold text-white">About This Experience</h2>
              <p className="mt-3 text-sm sm:text-base text-ink-secondary leading-relaxed">
                {event.description}
              </p>
            </div>

            <div className="pt-5 border-t border-white/10">
              <h3 className="text-xs font-mono uppercase tracking-[0.18em] text-crimson-bright mb-3.5">
                Event Highlights
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {event.highlights.map((hl) => (
                  <li key={hl} className="flex items-start gap-2.5 text-sm text-white">
                    <Check className="w-4 h-4 text-crimson-bright shrink-0 mt-0.5" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Event Agenda & Schedule */}
          {event.agenda && event.agenda.length > 0 && (
            <div className="bg-plum-card border border-white/10 rounded-2xl p-6 sm:p-8 space-y-5">
              <div>
                <h2 className="font-display text-xl font-bold text-white">
                  Event Agenda &amp; Schedule
                </h2>
                <p className="text-xs text-ink-secondary mt-0.5">Run of show &amp; stage timings</p>
              </div>

              <div className="space-y-3">
                {event.agenda.map((slot, idx) => (
                  <div
                    key={`${slot.time}-${idx}`}
                    className="p-4 rounded-xl bg-charcoal border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div className="flex items-start sm:items-center gap-4">
                      <span className="px-2.5 py-1 rounded-md bg-burgundy text-white font-mono text-xs font-semibold shrink-0">
                        {slot.time}
                      </span>
                      <p className="font-display text-sm sm:text-base font-semibold text-white">
                        {slot.title}
                      </p>
                    </div>
                    <span className="text-xs font-mono text-ink-secondary sm:text-right shrink-0">
                      {slot.stage}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Venue & Organizer */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-plum-card border border-white/10 rounded-2xl p-5 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-mono uppercase text-ink-secondary">
                <Building2 className="w-4 h-4 text-crimson-bright" />
                <span>Venue Details</span>
              </div>
              <p className="font-display text-lg font-bold text-white">{event.venue}</p>
              <p className="text-xs text-ink-secondary">
                {event.venueDetails?.address || event.location}
              </p>
              {event.venueDetails && (
                <div className="pt-2 border-t border-white/10 space-y-1 text-[11px] text-ink-secondary">
                  <p className="flex items-center gap-1.5 text-white">
                    <Users className="w-3.5 h-3.5 text-crimson-bright shrink-0" />
                    <span>Capacity: {event.venueDetails.capacity}</span>
                  </p>
                  <p>{event.venueDetails.access}</p>
                </div>
              )}
            </div>

            <div className="bg-plum-card border border-white/10 rounded-2xl p-5 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-mono uppercase text-ink-secondary">
                <ShieldCheck className="w-4 h-4 text-crimson-bright" />
                <span>Verified Organizer</span>
              </div>
              <p className="font-display text-lg font-bold text-white">
                {event.organizer.name}
              </p>
              <p className="text-xs text-ink-secondary">{event.organizer.role}</p>
              <div className="pt-2 border-t border-white/10 text-[11px] font-mono text-crimson-bright">
                {event.organizer.eventsHosted} curated events hosted
              </div>
            </div>
          </div>
        </div>

        {/* Right Sticky Booking Summary */}
        <aside className="lg:col-span-5 bg-plum border border-white/15 rounded-3xl p-6 sm:p-7 sticky top-24 space-y-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.18em] text-crimson-bright">
              Booking Summary
            </span>
            <h2 className="font-display text-2xl font-bold text-white mt-1">
              {selectedTier?.name}
            </h2>
            <p className="text-xs text-ink-secondary mt-1">
              {formatDate(event.date)} · {event.venue}
            </p>
          </div>

          {/* Quantity Controls */}
          <div className="flex items-center justify-between p-4 rounded-2xl bg-plum-card border border-white/10">
            <div>
              <p className="text-xs font-mono uppercase text-white">Ticket Quantity</p>
              <p className="text-xs text-ink-secondary">Max 8 tickets per order</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="vybe-btn-interactive w-9 h-9 rounded-full border border-white/20 bg-charcoal flex items-center justify-center text-white hover:border-crimson hover:bg-crimson"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={quantity}
                  initial={{ y: -8, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 8, opacity: 0 }}
                  transition={{ duration: 0.16 }}
                  className="font-mono text-lg font-bold text-white w-7 text-center inline-block"
                >
                  {quantity}
                </motion.span>
              </AnimatePresence>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(8, q + 1))}
                aria-label="Increase quantity"
                className="vybe-btn-interactive w-9 h-9 rounded-full border border-white/20 bg-charcoal flex items-center justify-center text-white hover:border-crimson hover:bg-crimson"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Price Breakdown */}
          <div className="space-y-3 pt-2 border-t border-white/10 text-sm">
            <div className="flex justify-between text-ink-secondary">
              <span>
                {selectedTier?.name} ({formatPrice(selectedTier?.price || 0)} × {quantity})
              </span>
              <span className="font-mono text-white">{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between text-ink-secondary">
              <span>Estimated Service Fee (6%)</span>
              <span className="font-mono text-white">{formatPrice(estimatedFee)}</span>
            </div>
            <div className="pt-3 border-t border-white/15 flex items-baseline justify-between">
              <span className="font-display font-bold text-white">Total Price</span>
              <motion.span
                key={totalWithFee}
                initial={{ opacity: 0.5, y: 3 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="font-display text-3xl font-bold text-crimson-bright"
              >
                {formatPrice(totalWithFee)}
              </motion.span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleProceedToBooking}
            className="group vybe-btn-interactive w-full inline-flex items-center justify-center gap-2 py-4 rounded-full bg-crimson hover:bg-crimson-hover text-white font-semibold text-sm"
          >
            <span>Continue to Booking — {formatPrice(totalWithFee)}</span>
            <ArrowRight className="w-4 h-4 vybe-arrow-r" />
          </button>

          <p className="text-[11px] text-center text-ink-secondary">
            Simulated checkout preview · {selectedTier?.available} passes available in this tier
          </p>
        </aside>
      </div>

      {/* Related Events */}
      {related.length > 0 && (
        <section className="pt-8 border-t border-white/10 space-y-5">
          <h2 className="font-display text-2xl font-bold text-white">Related Experiences</h2>
          <div className="vybe-event-grid">
            {related.map((ev, idx) => (
              <EventCard key={ev.id} event={ev} mode="app" index={idx} />
            ))}
          </div>
        </section>
      )}
    </motion.div>
  );
}
