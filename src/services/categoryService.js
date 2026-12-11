import { CATEGORIES, VENUES } from '../data/categories.js';
import { API_CONFIG, API_ENDPOINTS, simulateNetworkDelay } from '../config/api.js';
import { apiClient } from './apiClient.js';

/**
 * Category & Venue Service
 * Mode A: Returns local seed categories & venues
 * Mode B: Fetches GET /categories and GET /venues from backend
 */
export const categoryService = {
  async getCategories({ seedOverride } = {}) {
    const useSeed = seedOverride ?? API_CONFIG.enableSeedData;
    if (!useSeed) {
      const data = await apiClient.get(API_ENDPOINTS.CATEGORIES);
      return Array.isArray(data) ? data : data?.categories || [];
    }

    await simulateNetworkDelay(60);
    return [...CATEGORIES];
  },

  async getVenues({ seedOverride } = {}) {
    const useSeed = seedOverride ?? API_CONFIG.enableSeedData;
    if (!useSeed) {
      const data = await apiClient.get(API_ENDPOINTS.VENUES);
      return Array.isArray(data) ? data : data?.venues || [];
    }

    await simulateNetworkDelay(60);
    return [...VENUES];
  },
};
