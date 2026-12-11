import { SEED_SAVED_EVENT_IDS } from '../data/seedBookings.js';
import {
  API_CONFIG,
  API_ENDPOINTS,
  STORAGE_KEYS,
  simulateNetworkDelay,
} from '../config/api.js';
import { apiClient } from './apiClient.js';
import { authService } from './authService.js';

/**
 * User & Saved Events Service
 * Mode A: Reads/updates browser storage with seed defaults
 * Mode B: Calls GET/PUT /users/profile and GET/POST /users/saved-events
 */
export const userService = {
  async getProfile({ seedOverride } = {}) {
    const useSeed = seedOverride ?? API_CONFIG.enableSeedData;
    if (!useSeed) {
      const data = await apiClient.get(API_ENDPOINTS.USER_PROFILE);
      const user = data?.user || data;
      if (user) {
        localStorage.setItem(STORAGE_KEYS.AUTH_USER, JSON.stringify(user));
      }
      return user;
    }

    await simulateNetworkDelay(70);
    return authService.getCurrentUser();
  },

  async updateProfile(updates, { seedOverride } = {}) {
    const useSeed = seedOverride ?? API_CONFIG.enableSeedData;
    if (!useSeed) {
      const data = await apiClient.put(API_ENDPOINTS.USER_PROFILE, updates);
      const updated = data?.user || data;
      localStorage.setItem(STORAGE_KEYS.AUTH_USER, JSON.stringify(updated));
      return updated;
    }

    await simulateNetworkDelay(180);
    const current = authService.getCurrentUser();
    if (!current) throw new Error('No authenticated user found.');
    const updated = { ...current, ...updates };
    localStorage.setItem(STORAGE_KEYS.AUTH_USER, JSON.stringify(updated));
    return updated;
  },

  getSavedEventIds({ seedOverride } = {}) {
    const useSeed = seedOverride ?? API_CONFIG.enableSeedData;
    if (!useSeed) return [];
    if (typeof window === 'undefined') return [];

    try {
      const raw = localStorage.getItem(STORAGE_KEYS.SAVED_EVENTS);
      if (!raw) {
        localStorage.setItem(STORAGE_KEYS.SAVED_EVENTS, JSON.stringify(SEED_SAVED_EVENT_IDS));
        return SEED_SAVED_EVENT_IDS;
      }
      return JSON.parse(raw);
    } catch {
      return SEED_SAVED_EVENT_IDS;
    }
  },

  async fetchSavedEventIds({ seedOverride } = {}) {
    const useSeed = seedOverride ?? API_CONFIG.enableSeedData;
    if (!useSeed) {
      const data = await apiClient.get(API_ENDPOINTS.USER_SAVED_EVENTS);
      return Array.isArray(data) ? data : data?.savedEventIds || [];
    }
    return this.getSavedEventIds({ seedOverride: true });
  },

  async toggleSavedEvent(eventId, { seedOverride } = {}) {
    const useSeed = seedOverride ?? API_CONFIG.enableSeedData;
    if (!useSeed) {
      const data = await apiClient.post(API_ENDPOINTS.USER_SAVED_EVENTS, { eventId });
      return {
        savedIds: data?.savedEventIds || [],
        isSaved: Boolean(data?.isSaved),
      };
    }

    const current = this.getSavedEventIds({ seedOverride: true });
    const exists = current.includes(eventId);
    const updated = exists ? current.filter((id) => id !== eventId) : [eventId, ...current];
    localStorage.setItem(STORAGE_KEYS.SAVED_EVENTS, JSON.stringify(updated));
    return { savedIds: updated, isSaved: !exists };
  },
};
