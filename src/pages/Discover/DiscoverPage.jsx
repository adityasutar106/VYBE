import { useEffect, useState, useCallback, useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Calendar,
  MapPin,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { eventService } from '../../services/eventService';
import { useAppData } from '../../context/AppDataContext';
import { SearchFilterBar } from '../../components/SearchBar/SearchFilterBar';
import { EventCard } from '../../components/EventCard/EventCard';
import { CategoryCard } from '../../components/CategoryCard/CategoryCard';
import { SmartImage } from '../../components/UI/SmartImage';
import { ApiErrorState } from '../../components/UI/ApiErrorState';
import { formatDate, formatPrice } from '../../utils/formatters';
import { EASE_EDITORIAL } from '../../utils/motion';

const DEFAULT_FILTERS = {
  query: '',
  location: 'All',
  dateFilter: 'all',
  category: 'All',
  maxPrice: '',
  sortBy: 'popularity',
};

export function DiscoverPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const showCategoriesView = searchParams.get('view') === 'categories';
  const carouselRef = useRef(null);

  const { events: catalogEvents, categories } = useAppData();

  const [filters, setFilters] = useState(() => ({
    ...DEFAULT_FILTERS,
    query: searchParams.get('q') || '',
    category: searchParams.get('category') || 'All',
  }));

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const urlCategory = searchParams.get('category');
    const urlQuery = searchParams.get('q');
    if (urlCategory || urlQuery) {
      setFilters((prev) => ({
        ...prev,
        ...(urlCategory ? { category: urlCategory } : {}),
        ...(urlQuery ? { query: urlQuery } : {}),
      }));
    }
  }, [searchParams]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    eventService
      .getEvents(filters)
      .then((res) => {
        if (active) {
          setEvents(res);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (active) {
          setEvents([]);
          setError(err.message || 'Unable to load events.');
          setLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, [filters, reloadKey]);

  const handleFilterChange = useCallback((key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }, []);

  const handleReset = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
    setSearchParams({});
  }, [setSearchParams]);

  const scrollCarousel = (dir) => {
    if (!carouselRef.current) return;
    carouselRef.current.scrollBy({ left: dir * 340, behavior: 'smooth' });
  };

  const featuredEvent = catalogEvents[0] || events[0] || null;
  const trendingStrip = catalogEvents.slice(1, 7);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
            {showCategoriesView ? 'Browse by Category' : 'Discover Events'}
          </h1>
          <p className="text-sm text-ink-secondary mt-1">
            Filter concerts, festivals, tech summits, exhibitions, and workshops across cities.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSearchParams({})}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors ${
              !showCategoriesView
                ? 'bg-crimson text-white'
                : 'bg-plum-card text-ink-secondary hover:text-white border border-white/10'
            }`}
          >
            Event Feed
          </button>
          <button
            type="button"
            onClick={() => setSearchParams({ view: 'categories' })}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors ${
              showCategoriesView
                ? 'bg-crimson text-white'
                : 'bg-plum-card text-ink-secondary hover:text-white border border-white/10'
            }`}
          >
            All Categories ({categories.length})
          </button>
        </div>
      </div>

      {showCategoriesView ? (
        categories.length === 0 ? (
          <div className="bg-surface-elevated border border-edge rounded-3xl p-12 text-center text-sm text-ink-secondary">
            No categories available from the server.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {categories.map((cat, idx) => (
              <CategoryCard key={cat.id} category={cat} index={idx} />
            ))}
          </div>
        )
      ) : (
        <>
          {featuredEvent && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
                className="vybe-card-interactive relative rounded-3xl overflow-hidden border border-edge min-h-[260px] flex items-end group"
            >
              <SmartImage
                src={featuredEvent.bannerImage}
                alt={featuredEvent.title}
                eager
                className="absolute inset-0 w-full h-full group-hover:scale-[1.03] transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#1B1B1D] via-[#1B1B1D]/80 to-transparent" />

              <div className="relative z-10 p-6 sm:p-8 max-w-2xl">
                <span className="font-mono text-xs text-crimson-bright mb-2 block">
                  Featured Spotlight · {featuredEvent.category}
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                  {featuredEvent.title}
                </h2>
                <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-ink-secondary">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-crimson-bright" />
                    {formatDate(featuredEvent.date)}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-crimson-bright" />
                    {featuredEvent.venue}, {featuredEvent.city}
                  </span>
                  <span className="font-mono text-white font-semibold">
                    From {formatPrice(featuredEvent.price)}
                  </span>
                </div>
                <Link
                  to={`/app/events/${featuredEvent.id}`}
                  className="group/btn vybe-btn-interactive mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-crimson hover:bg-crimson-hover text-white text-xs font-semibold"
                >
                  <span>View Featured Event</span>
                  <ArrowUpRight className="w-3.5 h-3.5 vybe-arrow-tr" />
                </Link>
              </div>
            </motion.div>
          )}

          {trendingStrip.length > 0 && (
            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-bold text-white">
                  Editor&apos;s Picks Across Cities
                </h2>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => scrollCarousel(-1)}
                    aria-label="Scroll picks left"
                    className="vybe-btn-interactive w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white hover:border-crimson hover:bg-crimson"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollCarousel(1)}
                    aria-label="Scroll picks right"
                    className="vybe-btn-interactive w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white hover:border-crimson hover:bg-crimson"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div
                ref={carouselRef}
                className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory"
              >
                {trendingStrip.map((item) => (
                  <Link
                    key={item.id}
                    to={`/app/events/${item.id}`}
                    className="vybe-card-interactive snap-start shrink-0 w-72 sm:w-80 rounded-2xl overflow-hidden bg-plum border border-edge hover:border-crimson group"
                  >
                    <div className="relative h-36 overflow-hidden">
                      <SmartImage
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-4">
                      <div className="flex items-center justify-between text-[11px] font-mono mb-1">
                        <span className="text-crimson-bright">{item.category}</span>
                        <span className="text-ink-secondary">{formatDate(item.date)}</span>
                      </div>
                      <h3 className="font-display text-sm font-bold text-white truncate">
                        {item.title}
                      </h3>
                      <p className="text-xs text-ink-secondary truncate mt-1">
                        {item.city} · From {formatPrice(item.price)}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          <SearchFilterBar
            filters={filters}
            onFilterChange={handleFilterChange}
            onReset={handleReset}
            totalCount={events.length}
          />

          {error ? (
            <ApiErrorState
              title="Could not load events"
              message={error}
              onRetry={() => setReloadKey((k) => k + 1)}
            />
          ) : loading ? (
            <div className="vybe-event-grid">
              {Array.from({ length: 4 }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-[24rem] rounded-2xl animate-pulse bg-plum-card"
                />
              ))}
            </div>
          ) : events.length === 0 ? (
            <div className="bg-plum-card border border-white/10 rounded-3xl py-16 px-6 text-center space-y-4">
              <p className="font-display text-2xl font-bold text-white">
                No matching events found.
              </p>
              <p className="text-sm text-ink-secondary max-w-md mx-auto">
                Try broadening your city, price ceiling, or keyword filters to view more upcoming
                experiences.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-crimson hover:bg-crimson-hover text-white text-sm font-semibold transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Clear All Filters</span>
              </button>
            </div>
          ) : (
            <motion.div
              layout
              className="vybe-event-grid"
            >
              {events.map((event, idx) => (
                <EventCard key={event.id} event={event} mode="app" index={idx} />
              ))}
            </motion.div>
          )}
        </>
      )}
    </div>
  );
}
