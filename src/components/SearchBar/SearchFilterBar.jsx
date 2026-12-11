import { Search, MapPin, Calendar, SlidersHorizontal, RotateCcw } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';

export function SearchFilterBar({
  filters,
  onFilterChange,
  onReset,
  totalCount,
}) {
  const { categories } = useAppData();
  const cities = ['All', 'Mumbai', 'Bengaluru', 'New Delhi', 'Hyderabad', 'Pune'];

  return (
    <div className="bg-plum-card border border-white/10 rounded-2xl p-4 sm:p-5 space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
        <div className="md:col-span-5 relative">
          <Search className="w-4 h-4 text-ink-secondary absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={filters.query}
            onChange={(e) => onFilterChange('query', e.target.value)}
            placeholder="Search events, venues, or tags..."
            aria-label="Search events"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-charcoal border border-white/15 text-sm text-white placeholder:text-ink-muted focus:outline-none focus:border-crimson transition-colors"
          />
        </div>

        <div className="md:col-span-3 relative">
          <MapPin className="w-4 h-4 text-ink-secondary absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <select
            value={filters.location}
            onChange={(e) => onFilterChange('location', e.target.value)}
            aria-label="Filter by city"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-charcoal border border-white/15 text-sm text-white focus:outline-none focus:border-crimson appearance-none"
          >
            {cities.map((c) => (
              <option key={c} value={c}>
                {c === 'All' ? 'All Cities' : c}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2 relative">
          <Calendar className="w-4 h-4 text-ink-secondary absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <select
            value={filters.dateFilter}
            onChange={(e) => onFilterChange('dateFilter', e.target.value)}
            aria-label="Filter by date"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-charcoal border border-white/15 text-sm text-white focus:outline-none focus:border-crimson appearance-none"
          >
            <option value="all">Any Date</option>
            <option value="this-month">Dec 2026</option>
            <option value="next-30">Next 35 Days</option>
            <option value="2027">2027 Season</option>
          </select>
        </div>

        <div className="md:col-span-2 relative">
          <SlidersHorizontal className="w-4 h-4 text-ink-secondary absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <select
            value={filters.sortBy}
            onChange={(e) => onFilterChange('sortBy', e.target.value)}
            aria-label="Sort events"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-charcoal border border-white/15 text-sm text-white focus:outline-none focus:border-crimson appearance-none"
          >
            <option value="popularity">Most Popular</option>
            <option value="date-asc">Soonest Date</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Category Pills & Price Filter */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-2 border-t border-white/10">
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => onFilterChange('category', 'All')}
            className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
              filters.category === 'All'
                ? 'bg-crimson text-white font-semibold'
                : 'bg-charcoal text-ink-secondary hover:text-white border border-white/10'
            }`}
          >
            All Categories
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onFilterChange('category', cat.slug)}
              className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                filters.category === cat.slug
                  ? 'bg-crimson text-white font-semibold'
                  : 'bg-charcoal text-ink-secondary hover:text-white border border-white/10'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-4 shrink-0">
          <div className="flex items-center gap-2.5">
            <span className="text-xs font-mono text-ink-secondary">
              Max: {filters.maxPrice ? `₹${Number(filters.maxPrice).toLocaleString('en-IN')}` : 'Any'}
            </span>
            <input
              type="range"
              min="500"
              max="5000"
              step="250"
              value={filters.maxPrice || 5000}
              onChange={(e) =>
                onFilterChange('maxPrice', Number(e.target.value) === 5000 ? '' : e.target.value)
              }
              aria-label="Maximum price filter"
              className="w-24 accent-[#A50032] cursor-pointer"
            />
          </div>

          <span className="text-xs font-mono text-ink-muted">
            {totalCount} {totalCount === 1 ? 'event' : 'events'}
          </span>

          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary hover:text-white transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Clear filters</span>
          </button>
        </div>
      </div>
    </div>
  );
}
