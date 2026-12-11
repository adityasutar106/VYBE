import { CATEGORIES, VENUES } from '../data/categories';
import { API_ENDPOINTS, simulateNetworkDelay } from './api';

/**
 * Category & Venue Service — Proposed contracts:
 *   GET /api/categories
 *   GET /api/venues
 */
export const categoryService = {
  async getCategories() {
    void API_ENDPOINTS.CATEGORIES;
    await simulateNetworkDelay(60);
    return [...CATEGORIES];
  },

  async getVenues() {
    void API_ENDPOINTS.VENUES;
    await simulateNetworkDelay(60);
    return [...VENUES];
  },
};
