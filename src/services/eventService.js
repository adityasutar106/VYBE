import { EVENTS } from '../data/events.js';
import { API_CONFIG, API_ENDPOINTS, simulateNetworkDelay } from '../config/api.js';
import { apiClient } from './apiClient.js';

function filterSeedEvents(filters = {}) {
  let results = [...EVENTS];

  if (filters.query) {
    const q = filters.query.toLowerCase().trim();
    results = results.filter(
      (ev) =>
        ev.title.toLowerCase().includes(q) ||
        ev.subtitle.toLowerCase().includes(q) ||
        ev.category.toLowerCase().includes(q) ||
        ev.venue.toLowerCase().includes(q) ||
        ev.city.toLowerCase().includes(q) ||
        ev.tags.some((t) => t.toLowerCase().includes(q))
    );
  }

  if (filters.location && filters.location !== 'All') {
    const loc = filters.location.toLowerCase();
    results = results.filter(
      (ev) => ev.city.toLowerCase().includes(loc) || ev.location.toLowerCase().includes(loc)
    );
  }

  if (filters.category && filters.category !== 'All') {
    results = results.filter((ev) => ev.category === filters.category);
  }

  if (filters.maxPrice && Number(filters.maxPrice) > 0) {
    results = results.filter((ev) => ev.price <= Number(filters.maxPrice));
  }

  if (filters.dateFilter && filters.dateFilter !== 'all') {
    const now = new Date('2026-12-10T00:00:00');
    results = results.filter((ev) => {
      const evDate = new Date(ev.date);
      const diffDays = (evDate - now) / (1000 * 60 * 60 * 24);
      if (filters.dateFilter === 'this-month') {
        return evDate.getMonth() === 11 && evDate.getFullYear() === 2026;
      }
      if (filters.dateFilter === 'next-30') return diffDays >= 0 && diffDays <= 35;
      if (filters.dateFilter === '2027') return evDate.getFullYear() >= 2027;
      return true;
    });
  }

  if (filters.sortBy === 'date-asc') {
    results.sort((a, b) => new Date(a.date) - new Date(b.date));
  } else if (filters.sortBy === 'price-asc') {
    results.sort((a, b) => a.price - b.price);
  } else if (filters.sortBy === 'price-desc') {
    results.sort((a, b) => b.price - a.price);
  } else if (filters.sortBy === 'popularity') {
    results.sort((a, b) => b.popularity - a.popularity);
  }

  return results;
}

/**
 * Event Service
 * Mode A (VITE_ENABLE_SEED_DATA=true): Queries local seed catalog
 * Mode B (VITE_ENABLE_SEED_DATA=false): Queries GET /events and GET /events/:id
 */
export const eventService = {
  async getEvents(filters = {}, { seedOverride } = {}) {
    const useSeed = seedOverride ?? API_CONFIG.enableSeedData;

    if (!useSeed) {
      const data = await apiClient.get(API_ENDPOINTS.EVENTS, { query: filters });
      return Array.isArray(data) ? data : data?.events || [];
    }

    await simulateNetworkDelay(90);
    return filterSeedEvents(filters);
  },

  async getEventById(id, { seedOverride } = {}) {
    const useSeed = seedOverride ?? API_CONFIG.enableSeedData;

    if (!useSeed) {
      const data = await apiClient.get(API_ENDPOINTS.EVENT_BY_ID(id));
      return data?.event || data || null;
    }

    await simulateNetworkDelay(70);
    return EVENTS.find((ev) => ev.id === id || ev.slug === id) || null;
  },

  async getRelatedEvents(eventId, category, limit = 2, { seedOverride } = {}) {
    const useSeed = seedOverride ?? API_CONFIG.enableSeedData;

    if (!useSeed) {
      const all = await this.getEvents({ category }, { seedOverride: false }).catch(() => []);
      return all.filter((ev) => ev.id !== eventId).slice(0, limit);
    }

    await simulateNetworkDelay(50);
    return EVENTS.filter(
      (ev) => ev.id !== eventId && (ev.category === category || ev.featured)
    ).slice(0, limit);
  },
};
