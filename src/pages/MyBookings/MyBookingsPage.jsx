import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, Ticket, XCircle, ArrowUpRight } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';
import { SmartImage } from '../../components/UI/SmartImage';
import { ApiErrorState } from '../../components/UI/ApiErrorState';
import { formatDate, formatPrice } from '../../utils/formatters';

const STATUS_TABS = ['All', 'Upcoming', 'Completed', 'Cancelled'];

export function MyBookingsPage() {
  const { bookings, bookingsLoading, bookingsError, retryLoadBookings, cancelBooking } = useAppData();
  const [activeTab, setActiveTab] = useState('All');

  const filtered =
    activeTab === 'All'
      ? bookings
      : bookings.filter((b) => b.bookingStatus === activeTab);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
            My Bookings
          </h1>
          <p className="text-sm text-ink-secondary mt-1">
            Track upcoming passes, past attendance, and simulated payment statuses.
          </p>
        </div>

        <Link
          to="/app/discover"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-crimson hover:bg-crimson-hover text-white text-xs font-semibold transition-colors self-start sm:self-auto"
        >
          <span>Book Another Event</span>
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {STATUS_TABS.map((tab) => {
          const count =
            tab === 'All'
              ? bookings.length
              : bookings.filter((b) => b.bookingStatus === tab).length;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors shrink-0 ${
                activeTab === tab
                  ? 'bg-crimson text-white'
                  : 'bg-plum-card text-ink-secondary hover:text-white border border-white/10'
              }`}
            >
              {tab} ({count})
            </button>
          );
        })}
      </div>

      {bookingsError ? (
        <ApiErrorState title="Unable to load bookings" message={bookingsError} onRetry={retryLoadBookings} />
      ) : bookingsLoading ? (
        <div className="space-y-4">
          <div className="h-32 rounded-2xl animate-pulse bg-surface-elevated" />
          <div className="h-32 rounded-2xl animate-pulse bg-surface-elevated" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-plum-card border border-white/10 rounded-3xl p-12 text-center space-y-3">
          <p className="font-display text-xl font-bold text-white">
            No {activeTab.toLowerCase()} bookings.
          </p>
          <p className="text-sm text-ink-secondary">
            Discover upcoming live events to create a reservation.
          </p>
          <Link
            to="/app/discover"
            className="inline-flex items-center gap-2 mt-2 px-5 py-2.5 rounded-full bg-crimson text-white text-xs font-semibold"
          >
            Discover Events
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((b) => (
            <article
              key={b.id}
              className="vybe-card-interactive bg-plum-card border border-white/10 rounded-2xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-5 min-w-0">
                <SmartImage
                  src={b.image}
                  alt={b.eventTitle}
                  className="w-full sm:w-32 h-36 sm:h-24 rounded-xl shrink-0"
                />
                <div className="space-y-2 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs text-crimson-bright font-semibold">{b.id}</span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono uppercase ${
                        b.bookingStatus === 'Upcoming'
                          ? 'bg-crimson text-white'
                          : b.bookingStatus === 'Completed'
                          ? 'bg-plum text-ink-secondary'
                          : 'bg-burgundy text-crimson-bright'
                      }`}
                    >
                      {b.bookingStatus}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-charcoal text-[11px] font-mono text-ink-secondary">
                      {b.paymentStatus}
                    </span>
                  </div>

                  <h2 className="font-display text-xl font-bold text-white truncate">
                    {b.eventTitle}
                  </h2>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-secondary">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-crimson-bright" />
                      {formatDate(b.eventDate)} · {b.eventTime}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-ink-muted" />
                      {b.venue}
                    </span>
                  </div>

                  <p className="text-xs text-ink-muted">
                    Booked on {formatDate(b.bookingDate)} · {b.tierName} × {b.quantity}
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end justify-between gap-3 pt-4 lg:pt-0 border-t lg:border-t-0 border-white/10 shrink-0">
                <div className="lg:text-right">
                  <span className="text-[11px] font-mono uppercase text-ink-muted block">
                    Total Amount
                  </span>
                  <span className="font-display text-2xl font-bold text-white">
                    {formatPrice(b.totalAmount)}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {b.bookingStatus !== 'Cancelled' && (
                    <Link
                      to="/app/tickets"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-crimson hover:bg-crimson-hover text-white text-xs font-semibold transition-colors"
                    >
                      <Ticket className="w-3.5 h-3.5" />
                      <span>View Ticket</span>
                    </Link>
                  )}

                  <Link
                    to={`/app/events/${b.eventId}`}
                    className="px-3.5 py-2 rounded-full border border-crimson hover:bg-crimson/20 text-xs font-medium text-white transition-colors"
                  >
                    Event Info
                  </Link>

                  {b.bookingStatus === 'Upcoming' && (
                    <button
                      type="button"
                      onClick={() => cancelBooking(b.id)}
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-full text-xs font-medium text-crimson-bright hover:bg-burgundy/60 transition-colors"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      <span>Cancel</span>
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
