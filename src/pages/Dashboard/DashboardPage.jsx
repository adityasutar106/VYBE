import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CalendarCheck,
  Ticket,
  Heart,
  ArrowUpRight,
  Compass,
  UserCheck,
  Clock,
  MapPin,
  BarChart3,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import { EventCard } from '../../components/EventCard/EventCard';
import { SmartImage } from '../../components/UI/SmartImage';
import { AnimatedCounter } from '../../components/UI/AnimatedCounter';
import { ApiErrorState } from '../../components/UI/ApiErrorState';
import { formatDate, formatPrice } from '../../utils/formatters';
import { EASE_EDITORIAL } from '../../utils/motion';

export function DashboardPage() {
  const { user } = useAuth();
  const {
    events,
    eventsError,
    retryLoadEvents,
    bookings,
    bookingsError,
    retryLoadBookings,
    savedEventIds,
  } = useAppData();

  const upcomingBookings = bookings.filter((b) => b.bookingStatus === 'Upcoming');
  const completedBookings = bookings.filter((b) => b.bookingStatus === 'Completed');
  const cancelledBookings = bookings.filter((b) => b.bookingStatus === 'Cancelled');

  const activeBookings = bookings.filter((b) => b.bookingStatus !== 'Cancelled');
  const totalDigitalTickets = activeBookings.reduce((acc, b) => acc + b.quantity, 0);
  const totalCommittedSpend = activeBookings.reduce((acc, b) => acc + b.totalAmount, 0);

  const activitySeries = useMemo(() => {
    const monthBuckets = [
      { key: '2026-10', label: 'Oct', bookings: 0, tickets: 0, spend: 0 },
      { key: '2026-11', label: 'Nov', bookings: 0, tickets: 0, spend: 0 },
      { key: '2026-12', label: 'Dec', bookings: 0, tickets: 0, spend: 0 },
    ];

    bookings.forEach((b) => {
      const dateStr = b.bookingDate || '';
      const ym = dateStr.slice(0, 7);
      const bucket = monthBuckets.find((m) => m.key === ym);
      if (bucket) {
        bucket.bookings += 1;
        if (b.bookingStatus !== 'Cancelled') {
          bucket.tickets += b.quantity;
          bucket.spend += b.totalAmount;
        }
      }
    });

    const maxSpend = Math.max(...monthBuckets.map((m) => m.spend), 1);
    return monthBuckets.map((m) => ({
      ...m,
      heightPct: Math.max(Math.round((m.spend / maxSpend) * 100), m.bookings > 0 ? 18 : 8),
    }));
  }, [bookings]);

  const recommendedEvents = events.filter((ev) =>
    user?.preferences?.length ? user.preferences.includes(ev.category) : ev.featured
  ).slice(0, 3);

  const firstName = user?.fullName?.split(' ')[0] || 'Member';

  return (
    <div className="space-y-8">
      {/* Welcome & Profile Banner */}
      <motion.section
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
        className="bg-surface-elevated border border-edge rounded-3xl p-6 sm:p-8"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-4 sm:gap-5">
            <SmartImage
              src={user?.avatar}
              alt={user?.fullName || 'Member'}
              eager
              className="w-16 h-16 rounded-2xl border border-white/20 shrink-0"
            />
            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Welcome back, {firstName}.
              </h1>
              <p className="text-sm text-ink-secondary mt-1">
                {user?.city || 'Mumbai'} · Member since {user?.memberSince || '2026'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/app/discover"
              className="vybe-btn-interactive inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-crimson hover:bg-crimson-hover text-white text-xs sm:text-sm font-semibold"
            >
              <Compass className="w-4 h-4" />
              <span>Discover Events</span>
            </Link>
            <Link
              to="/app/tickets"
              className="vybe-btn-interactive inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-burgundy hover:bg-burgundy-light border border-crimson/60 text-white text-xs sm:text-sm font-semibold"
            >
              <Ticket className="w-4 h-4 text-white" />
              <span>View Digital Tickets</span>
            </Link>
          </div>
        </div>
      </motion.section>

      {/* Metrics Grid */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: 'Upcoming Bookings',
            value: upcomingBookings.length,
            sub: upcomingBookings[0] ? `Next: ${formatDate(upcomingBookings[0].eventDate)}` : 'No upcoming events',
            icon: CalendarCheck,
            to: '/app/my-bookings',
          },
          {
            label: 'Total Bookings',
            value: bookings.length,
            sub: `${completedBookings.length} completed · ${cancelledBookings.length} cancelled`,
            icon: Clock,
            to: '/app/my-bookings',
          },
          {
            label: 'Saved Events',
            value: savedEventIds.length,
            sub: 'Shortlisted experiences',
            icon: Heart,
            to: '/app/saved-events',
          },
          {
            label: 'Digital Tickets',
            value: totalDigitalTickets,
            sub: `Across ${activeBookings.length} active bookings`,
            icon: Ticket,
            to: '/app/tickets',
          },
        ].map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.05, ease: EASE_EDITORIAL }}
            >
              <Link
                to={stat.to}
        className={`block h-full rounded-2xl p-5 vybe-card-interactive group border ${
                  idx === 0
                    ? 'bg-burgundy/40 border-crimson/50 hover:border-crimson'
                    : 'bg-surface-elevated border-edge hover:border-crimson/60'
                }`}
              >
                <div className="flex items-center justify-between">
                  <Icon className={`w-5 h-5 ${idx === 0 || idx === 3 ? 'text-crimson-bright' : 'text-ink-secondary'}`} />
                  <ArrowUpRight className="w-4 h-4 text-ink-muted group-hover:text-white vybe-arrow-tr transition-colors" />
                </div>
                <p className="font-display text-3xl font-bold text-white mt-4 tabular-nums">
                  <AnimatedCounter target={stat.value} duration={560} />
                </p>
                <p className="text-xs font-mono uppercase tracking-wider text-ink-secondary mt-1">
                  {stat.label}
                </p>
                <p className="text-[11px] text-ink-muted mt-1.5 truncate">{stat.sub}</p>
              </Link>
            </motion.div>
          );
        })}
      </section>

      {/* Two-Column Activity + Analytics/Quick Actions */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-surface border border-edge rounded-2xl p-6">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="font-display text-xl font-bold text-white">
                  Recent Booking Activity
                </h2>
                <p className="text-xs text-ink-secondary mt-0.5">
                  Your latest reservations and simulated ticket confirmations
                </p>
              </div>
              <Link to="/app/my-bookings" className="text-xs font-semibold text-crimson-bright hover:underline">
                View All →
              </Link>
            </div>

            {bookingsError ? (
              <ApiErrorState
                title="Unable to load bookings"
                message={bookingsError}
                onRetry={retryLoadBookings}
              />
            ) : bookings.length === 0 ? (
              <div className="py-10 text-center text-sm text-ink-secondary">
                No bookings yet. Explore upcoming events to reserve your first ticket.
              </div>
            ) : (
              <div className="space-y-3">
                {bookings.slice(0, 4).map((b) => (
                  <div
                    key={b.id}
                    className="group vybe-card-interactive p-4 rounded-xl bg-surface-elevated border border-edge hover:border-crimson/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="w-16 h-16 rounded-xl overflow-hidden border border-white/10 shrink-0">
                        <SmartImage
                          src={b.image}
                          alt={b.eventTitle}
                          className="w-full h-full transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-[11px] font-mono text-crimson-bright">{b.id}</span>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-mono uppercase ${
                              b.bookingStatus === 'Upcoming'
                                ? 'bg-crimson text-white'
                                : b.bookingStatus === 'Completed'
                                ? 'bg-plum text-ink-secondary'
                                : 'bg-burgundy text-crimson-bright'
                            }`}
                          >
                            {b.bookingStatus}
                          </span>
                        </div>
                        <h3 className="font-display text-sm sm:text-base font-bold text-white truncate mt-0.5">
                          {b.eventTitle}
                        </h3>
                        <p className="text-xs text-ink-secondary flex items-center gap-2 mt-0.5">
                          <span>{formatDate(b.eventDate)}</span>
                          <span>·</span>
                          <span className="truncate">
                            {b.tierName} × {b.quantity}
                          </span>
                        </p>
                      </div>
                    </div>

                    <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                      <span className="font-mono text-sm font-semibold text-white">
                        {formatPrice(b.totalAmount)}
                      </span>
                      <Link
                        to={`/app/events/${b.eventId}`}
                        className="text-xs text-ink-secondary hover:text-white transition-colors"
                      >
                        Event Details →
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
          <div className="bg-surface border border-edge rounded-2xl p-6 space-y-5">
            <div className="flex items-start justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-crimson-bright" />
                <span>Booking Spend (Q4 2026)</span>
              </h2>
              <span className="font-mono text-sm font-bold text-white tabular-nums">
                <AnimatedCounter target={totalCommittedSpend} prefix="₹" duration={580} />
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3 items-end h-32 pt-4 px-2 border-b border-edge pb-3">
              {activitySeries.map((item, idx) => (
                <div key={item.key} className="flex flex-col items-center justify-end h-full gap-2">
                  <span className="text-[10px] font-mono text-ink-secondary">
                    <AnimatedCounter target={item.tickets} duration={480} /> {item.tickets === 1 ? 'tkt' : 'tkts'}
                  </span>
                  <div className="w-full max-w-[44px] flex-1 flex items-end">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${item.heightPct}%` }}
                      transition={{ duration: 0.52, delay: idx * 0.06, ease: EASE_EDITORIAL }}
                      title={`${item.label}: ${formatPrice(item.spend)}`}
                      className={`w-full rounded-t-lg transition-colors ${
                        item.spend > 0
                          ? idx === 2
                            ? 'bg-crimson hover:bg-crimson-hover'
                            : 'bg-plum hover:bg-crimson'
                          : 'bg-surface-elevated border border-edge'
                      }`}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-3 text-center">
              {activitySeries.map((item) => (
                <div key={item.key}>
                  <p className="text-xs font-mono text-white">{item.label}</p>
                  <p className="text-[10px] font-mono text-ink-secondary">
                    {item.spend > 0 ? formatPrice(item.spend) : '₹0'}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-surface border border-edge rounded-2xl p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-white">Quick Actions</h2>
            <div className="grid grid-cols-1 gap-2.5">
              {[
                { label: 'Browse All Events', to: '/app/discover', icon: Compass },
                { label: 'Book a Ticket', to: '/app/booking', icon: CalendarCheck },
                { label: 'Saved Events', to: '/app/saved-events', icon: Heart },
                { label: 'Account Settings', to: '/app/profile', icon: UserCheck },
              ].map((action) => {
                const Icon = action.icon;
                return (
                  <Link
                    key={action.label}
                    to={action.to}
                    className="group vybe-btn-interactive flex items-center justify-between p-3 rounded-xl bg-surface-elevated hover:bg-burgundy/60 border border-edge text-sm font-medium text-white"
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="w-4 h-4 text-crimson-bright" />
                      {action.label}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-ink-muted group-hover:text-white vybe-arrow-tr" />
                  </Link>
                );
              })}
            </div>
          </div>

          {upcomingBookings[0] && (
            <div className="bg-plum border border-crimson/50 rounded-2xl p-6 space-y-3">
              <span className="text-[11px] font-mono uppercase tracking-wider text-crimson-bright">
                Next Scheduled Event
              </span>
              <h3 className="font-display text-lg font-bold text-white">
                {upcomingBookings[0].eventTitle}
              </h3>
              <p className="text-xs text-ink-secondary flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-crimson-bright shrink-0" />
                {upcomingBookings[0].venue}
              </p>
              <Link
                to="/app/tickets"
                className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-crimson-bright transition-colors"
              >
                <span>Open Digital Tickets</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Recommended Events */}
      <section className="space-y-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-white">
              Recommended Upcoming Events
            </h2>
          </div>
          <Link to="/app/discover" className="text-sm font-semibold text-crimson-bright hover:underline shrink-0">
            Explore All →
          </Link>
        </div>

        {eventsError ? (
          <ApiErrorState
            title="Unable to load recommended events"
            message={eventsError}
            onRetry={retryLoadEvents}
          />
        ) : recommendedEvents.length === 0 ? (
          <div className="bg-surface border border-edge rounded-2xl p-8 text-center text-sm text-ink-secondary">
            No recommended events available right now.
          </div>
        ) : (
          <div className="vybe-event-grid">
            {recommendedEvents.map((ev, idx) => (
              <EventCard key={ev.id} event={ev} mode="app" index={idx} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
