import { API_ENDPOINTS, simulateNetworkDelay } from './api';
import { authService } from './authService';

const AUTH_USER_KEY = 'vybe_mock_user';
const SAVED_EVENTS_KEY = 'vybe_saved_events';
const DEFAULT_SAVED_IDS = ['evt-01', 'evt-03', 'evt-05', 'evt-08'];

/**
 * User & Saved Events Service — Proposed contract:
 *   GET /api/users/profile
 */
export const userService = {
  async getProfile() {
    void API_ENDPOINTS.USER_PROFILE;
    await simulateNetworkDelay(80);
    return authService.getCurrentUser();
  },

  async updateProfile(updates) {
    await simulateNetworkDelay(220);
    const current = authService.getCurrentUser();
    if (!current) throw new Error('No authenticated user found.');
    const updated = { ...current, ...updates };
    localStorage.setItem(AUTH_USER_KEY, JSON.stringify(updated));
    return updated;
  },

  getSavedEventIds() {
    try {
      const raw = localStorage.getItem(SAVED_EVENTS_KEY);
      if (!raw) {
        localStorage.setItem(SAVED_EVENTS_KEY, JSON.stringify(DEFAULT_SAVED_IDS));
        return DEFAULT_SAVED_IDS;
      }
      return JSON.parse(raw);
    } catch {
      return DEFAULT_SAVED_IDS;
    }
  },

  toggleSavedEvent(eventId) {
    const current = this.getSavedEventIds();
    const exists = current.includes(eventId);
    const updated = exists ? current.filter((id) => id !== eventId) : [eventId, ...current];
    localStorage.setItem(SAVED_EVENTS_KEY, JSON.stringify(updated));
    return { savedIds: updated, isSaved: !exists };
  },
};
