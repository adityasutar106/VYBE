import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Minus,
  Plus,
  ShieldAlert,
  Ticket,
  Calendar,
  MapPin,
  ArrowRight,
  AlertCircle,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import { SmartImage } from '../../components/UI/SmartImage';
import { ApiErrorState } from '../../components/UI/ApiErrorState';
import { formatDate, formatPrice } from '../../utils/formatters';

export function BookingPage() {
  const { user } = useAuth();
  const {
    isSeedMode,
    events,
    eventsLoading,
    eventsError,
    retryLoadEvents,
    bookingDraft,
    setBookingDraft,
    createBooking,
  } = useAppData();

  const selectedEvent = useMemo(
    () => events.find((e) => e.id === bookingDraft.eventId) || events[0] || null,
    [events, bookingDraft.eventId]
  );

  const selectedTier = useMemo(
    () =>
      selectedEvent?.ticketTiers?.find((t) => t.id === bookingDraft.tierId) ||
      selectedEvent?.ticketTiers?.[0] ||
      null,
    [selectedEvent, bookingDraft.tierId]
  );

  const [customerName, setCustomerName] = useState(user?.fullName || '');
  const [customerEmail, setCustomerEmail] = useState(user?.email || '');
  const [customerPhone, setCustomerPhone] = useState(user?.phone || '');
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  if (eventsError) {
    return <ApiErrorState title="Unable to load event catalog" message={eventsError} onRetry={retryLoadEvents} />;
  }

  if (eventsLoading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-28 rounded-2xl bg-surface-elevated" />
        <div className="h-80 rounded-2xl bg-surface-elevated" />
      </div>
    );
  }

  if (!selectedEvent || !selectedTier) {
    return (
      <div className="bg-surface-elevated border border-edge rounded-3xl p-12 text-center space-y-4">
        <h1 className="font-display text-2xl font-bold text-white">No events available for booking</h1>
        <p className="text-sm text-ink-secondary">
          Return to Discover Events once your backend or seed catalog has active listings.
        </p>
        <Link
          to="/app/discover"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-crimson text-white text-sm font-semibold"
        >
          Go to Discover Events
        </Link>
      </div>
    );
  }

  const quantity = bookingDraft.quantity || 1;
  const unitPrice = selectedTier.price;
  const subtotal = unitPrice * quantity;
  const serviceFee = Math.round(subtotal * 0.06);
  const totalAmount = subtotal + serviceFee;

  const handleEventSwitch = (eventId) => {
    const ev = events.find((item) => item.id === eventId) || events[0];
    setBookingDraft({
      eventId: ev.id,
      tierId: ev.ticketTiers?.[0]?.id || '',
      quantity: 1,
    });
  };

  const handleConfirmBooking = async (e) => {
    e.preventDefault();
    setSubmitError('');
    const nextErrors = {};
    if (customerName.trim().length < 2) nextErrors.customerName = 'Full name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail.trim())) {
      nextErrors.customerEmail = 'Valid email is required.';
    }
    if (!/^[+\d\s-]{8,15}$/.test(customerPhone.trim())) {
      nextErrors.customerPhone = 'Valid phone number is required.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      const booking = await createBooking({
        event: selectedEvent,
        tier: selectedTier,
        quantity,
        subtotal,
        serviceFee,
        totalAmount,
        customerName: customerName.trim(),
        customerEmail: customerEmail.trim(),
        customerPhone: customerPhone.trim(),
      });
      setConfirmedBooking(booking);
    } catch (err) {
      setSubmitError(err.message || 'Could not complete booking.');
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmedBooking) {
    return (
      <div className="max-w-2xl mx-auto py-8" style={{ perspective: 1100 }}>
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="bg-plum-card border border-crimson/60 rounded-3xl p-8 sm:p-10 text-center space-y-6"
        >
          {/* Verification Halo Ring + Checkmark */}
          <div className="relative w-16 h-16 mx-auto flex items-center justify-center">
            <motion.span
              aria-hidden="true"
              initial={{ scale: 0.7, opacity: 0.65 }}
              animate={{ scale: 1.55, opacity: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 rounded-full border border-crimson"
            />
            <motion.div
              initial={{ scale: 0.65, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.38, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="w-16 h-16 rounded-full bg-burgundy border border-crimson/60 text-crimson-bright flex items-center justify-center"
            >
              <CheckCircle2 className="w-8 h-8" />
            </motion.div>
          </div>

          <div>
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-crimson-bright">
              {isSeedMode ? 'Simulated Booking Confirmed' : 'Booking Confirmed'}
            </span>
            <h1 className="font-display text-3xl font-bold text-white mt-2">
              You&apos;re going to {confirmedBooking.eventTitle}!
            </h1>
            <p className="mt-2 text-sm text-ink-secondary">
              Booking ID <span className="font-mono text-white">{confirmedBooking.id}</span> has
              been saved to your booking history and digital ticket vault.
            </p>
          </div>

          {/* Unfolding Digital Pass Celebration Card */}
          <motion.div
            initial={{ opacity: 0, y: 16, rotateX: -12 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 0.52, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-2xl bg-charcoal border border-crimson/50 text-left shadow-[0_14px_30px_rgba(0,0,0,0.45)]"
          >
            <div
              aria-hidden="true"
              className="vybe-crimson-sweep-once pointer-events-none absolute inset-y-0 -left-1/2 w-[85%] z-10"
            />
            <div className="p-4 sm:p-5 bg-burgundy/55 border-b border-dashed border-white/15 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <SmartImage
                  src={confirmedBooking.image}
                  alt={confirmedBooking.eventTitle}
                  className="w-11 h-11 rounded-xl shrink-0 border border-white/15"
                />
                <div className="min-w-0">
                  <p className="text-[10px] font-mono uppercase tracking-widest text-crimson-bright">
                    Digital Pass Issued
                  </p>
                  <p className="font-display text-sm sm:text-base font-bold text-white truncate">
                    {confirmedBooking.eventTitle}
                  </p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-crimson text-white text-[10px] font-mono font-bold uppercase shrink-0">
                {confirmedBooking.tierName}
              </span>
            </div>

            <div className="p-5 space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-ink-secondary">Attendee</span>
                <span className="text-white font-medium">{confirmedBooking.customerName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink-secondary">Tickets</span>
                <span className="text-white font-medium">
                  {confirmedBooking.tierName} × {confirmedBooking.quantity}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink-secondary">Total</span>
                <span className="font-mono font-bold text-crimson-bright">
                  {formatPrice(confirmedBooking.totalAmount)}
                </span>
              </div>
            </div>
          </motion.div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              to="/app/tickets"
              className="group vybe-btn-interactive inline-flex items-center gap-2 px-6 py-3 rounded-full bg-crimson hover:bg-crimson-hover text-white text-sm font-semibold"
            >
              <Ticket className="w-4 h-4" />
              <span>View Digital Tickets</span>
            </Link>
            <Link
              to="/app/my-bookings"
              className="vybe-btn-interactive inline-flex items-center gap-2 px-6 py-3 rounded-full border border-crimson text-white text-sm font-semibold hover:bg-crimson/20"
            >
              <span>Go to My Bookings</span>
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
          Complete Your Booking
        </h1>
        <p className="text-sm text-ink-secondary mt-1">
          Review your selected event, ticket tier, and attendee details.
        </p>
      </div>

      {isSeedMode && (
        <div className="p-4 rounded-2xl bg-burgundy/40 border border-crimson/50 flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-crimson-bright shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-white">
            <span className="font-semibold">Simulated Checkout Environment:</span> No real payment
            gateway is integrated. Confirming generates a mock booking record and decorative digital
            ticket inside your browser storage.
          </div>
        </div>
      )}

      {submitError && (
        <div
          role="alert"
          className="p-4 rounded-2xl bg-burgundy/70 border border-crimson flex items-start gap-3 text-sm text-white"
        >
          <AlertCircle className="w-5 h-5 text-crimson-bright shrink-0 mt-0.5" />
          <span>{submitError}</span>
        </div>
      )}

      <form onSubmit={handleConfirmBooking} noValidate className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-plum-card border border-white/10 rounded-2xl p-6 space-y-5">
            <h2 className="font-display text-xl font-bold text-white">1. Event &amp; Tickets</h2>

            <div>
              <label htmlFor="booking-event" className="block text-xs font-mono uppercase tracking-wider text-ink-secondary mb-2">
                Selected Event
              </label>
              <select
                id="booking-event"
                value={selectedEvent.id}
                onChange={(e) => handleEventSwitch(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-charcoal border border-white/15 text-sm text-white focus:outline-none focus:border-crimson"
              >
                {events.map((ev) => (
                  <option key={ev.id} value={ev.id}>
                    {ev.title} — {formatDate(ev.date)} ({ev.city})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {selectedEvent.ticketTiers.map((tier) => {
                const active = tier.id === selectedTier.id;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setBookingDraft((prev) => ({ ...prev, tierId: tier.id }))}
                    className={`vybe-btn-interactive p-4 rounded-xl border-2 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson ${
                      active
                        ? 'bg-burgundy/65 border-crimson'
                        : 'bg-plum border-white/10 hover:border-crimson/65 hover:bg-burgundy/25 hover:-translate-y-0.5'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-display font-bold text-sm text-white">{tier.name}</span>
                      <span className="font-mono text-sm font-bold text-crimson-bright">
                        {formatPrice(tier.price)}
                      </span>
                    </div>
                    <p className="text-[11px] text-ink-secondary mt-1">{tier.available} available</p>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between p-4 rounded-xl bg-charcoal border border-white/10">
              <span className="text-sm font-medium text-white">Ticket Quantity</span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setBookingDraft((prev) => ({ ...prev, quantity: Math.max(1, quantity - 1) }))
                  }
                  aria-label="Decrease ticket quantity"
                  className="vybe-btn-interactive w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white hover:border-crimson hover:bg-crimson focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="font-mono text-base font-bold text-white w-6 text-center">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setBookingDraft((prev) => ({ ...prev, quantity: Math.min(8, quantity + 1) }))
                  }
                  aria-label="Increase ticket quantity"
                  className="vybe-btn-interactive w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white hover:border-crimson hover:bg-crimson focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div className="bg-plum-card border border-white/10 rounded-2xl p-6 space-y-4">
            <h2 className="font-display text-xl font-bold text-white">
              2. Attendee Details
            </h2>

            <div>
              <label htmlFor="bk-name" className="block text-xs font-mono uppercase tracking-wider text-ink-secondary mb-1.5">
                Full Name
              </label>
              <input
                id="bk-name"
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-charcoal border border-white/15 text-sm text-white focus:outline-none focus:border-crimson"
              />
              {errors.customerName && <p className="mt-1 text-xs text-crimson-bright">{errors.customerName}</p>}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="bk-email" className="block text-xs font-mono uppercase tracking-wider text-ink-secondary mb-1.5">
                  Email Address
                </label>
                <input
                  id="bk-email"
                  type="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-charcoal border border-white/15 text-sm text-white focus:outline-none focus:border-crimson"
                />
                {errors.customerEmail && (
                  <p className="mt-1 text-xs text-crimson-bright">{errors.customerEmail}</p>
                )}
              </div>

              <div>
                <label htmlFor="bk-phone" className="block text-xs font-mono uppercase tracking-wider text-ink-secondary mb-1.5">
                  Phone Number
                </label>
                <input
                  id="bk-phone"
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-charcoal border border-white/15 text-sm text-white focus:outline-none focus:border-crimson"
                />
                {errors.customerPhone && (
                  <p className="mt-1 text-xs text-crimson-bright">{errors.customerPhone}</p>
                )}
              </div>
            </div>
          </div>
        </div>

        <aside className="lg:col-span-5 bg-plum border border-white/15 rounded-3xl p-6 space-y-5 sticky top-24">
          <div className="flex items-center gap-4">
            <SmartImage
              src={selectedEvent.image}
              alt={selectedEvent.title}
              className="w-20 h-20 rounded-xl shrink-0"
            />
            <div className="min-w-0">
              <span className="text-[11px] font-mono uppercase text-crimson-bright">
                {selectedEvent.category}
              </span>
              <h2 className="font-display text-lg font-bold text-white truncate">
                {selectedEvent.title}
              </h2>
              <p className="text-xs text-ink-secondary flex items-center gap-1 mt-1">
                <Calendar className="w-3.5 h-3.5 text-crimson-bright shrink-0" />
                {formatDate(selectedEvent.date)}
              </p>
              <p className="text-xs text-ink-secondary flex items-center gap-1 mt-0.5 truncate">
                <MapPin className="w-3.5 h-3.5 text-ink-muted shrink-0" />
                {selectedEvent.venue}
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-white/10 space-y-3 text-sm">
            <div className="flex justify-between text-ink-secondary">
              <span>
                {selectedTier.name} ({formatPrice(unitPrice)} × {quantity})
              </span>
              <span className="font-mono text-white">{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between text-ink-secondary">
              <span>Sample Platform Fee (6%)</span>
              <span className="font-mono text-white">{formatPrice(serviceFee)}</span>
            </div>
            <div className="pt-3 border-t border-white/15 flex justify-between items-baseline">
              <span className="font-display font-bold text-white">
                {isSeedMode ? 'Total (Simulated)' : 'Total'}
              </span>
              <span className="font-display text-2xl font-bold text-crimson-bright">
                {formatPrice(totalAmount)}
              </span>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-crimson hover:bg-crimson-hover text-white font-semibold text-sm disabled:opacity-60 transition-colors"
          >
            <span>
              {submitting
                ? 'Confirming Reservation...'
                : isSeedMode
                ? 'Confirm Simulated Booking'
                : 'Confirm Booking'}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </aside>
      </form>
    </div>
  );
}
