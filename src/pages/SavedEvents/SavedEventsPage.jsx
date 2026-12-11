import { Link } from 'react-router-dom';
import { Compass, HeartOff } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';
import { EventCard } from '../../components/EventCard/EventCard';
import { ApiErrorState } from '../../components/UI/ApiErrorState';

export function SavedEventsPage() {
  const { events, eventsLoading, eventsError, retryLoadEvents, savedEventIds } = useAppData();
  const savedEvents = events.filter((ev) => savedEventIds.includes(ev.id));

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
            Saved Events
          </h1>
          <p className="text-sm text-ink-secondary mt-1">
            Events you&apos;ve bookmarked to attend or book later ({savedEvents.length}).
          </p>
        </div>

        <Link
          to="/app/discover"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-crimson hover:bg-crimson text-xs font-semibold text-white transition-colors self-start sm:self-auto"
        >
          <Compass className="w-4 h-4" />
          <span>Explore More</span>
        </Link>
      </div>

      {eventsError ? (
        <ApiErrorState message={eventsError} onRetry={retryLoadEvents} />
      ) : eventsLoading ? (
        <div className="vybe-event-grid">
          <div className="h-[24rem] rounded-2xl animate-pulse bg-surface-elevated" />
          <div className="h-[24rem] rounded-2xl animate-pulse bg-surface-elevated" />
          <div className="h-[24rem] rounded-2xl animate-pulse bg-surface-elevated" />
        </div>
      ) : savedEvents.length === 0 ? (
        <div className="bg-plum-card border border-white/10 rounded-3xl py-16 px-6 text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-plum text-ink-secondary flex items-center justify-center mx-auto">
            <HeartOff className="w-5 h-5" />
          </div>
          <h2 className="font-display text-2xl font-bold text-white">No saved events yet</h2>
          <p className="text-sm text-ink-secondary max-w-md mx-auto">
            Tap the heart icon on any event card while browsing to save it to your collection.
          </p>
          <Link
            to="/app/discover"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-crimson hover:bg-crimson-hover text-white text-sm font-semibold transition-colors"
          >
            Discover Events
          </Link>
        </div>
      ) : (
        <div className="vybe-event-grid">
          {savedEvents.map((event, idx) => (
            <EventCard key={event.id} event={event} mode="app" index={idx} />
          ))}
        </div>
      )}
    </div>
  );
}
