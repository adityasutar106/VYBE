/**
 * Centralized VYBE API & Seed Configuration
 *
 * All environment-driven configuration lives here.
 * Individual components must never hardcode backend URLs or toggle flags.
 */

const env =
  typeof import.meta !== 'undefined' && import.meta.env
    ? import.meta.env
    : typeof process !== 'undefined'
    ? process.env
    : {};

const rawSeedFlag = env.VITE_ENABLE_SEED_DATA;

export const API_CONFIG = {
  // Base URL for the future backend API (e.g. http://localhost:8000/api or https://api.yourdomain.com/api)
  baseUrl: (env.VITE_API_BASE_URL || 'http://localhost:8000/api').replace(/\/+$/, ''),
  timeoutMs: Number(env.VITE_API_TIMEOUT_MS) > 0 ? Number(env.VITE_API_TIMEOUT_MS) : 10000,
  // Mode A (true, default) uses local seed data; Mode B (false) uses live backend API exclusively
  enableSeedData: rawSeedFlag === undefined ? true : String(rawSeedFlag).toLowerCase() !== 'false',
  simulatedLatencyMs: 160,
};

/**
 * Centralized REST API Endpoint Contracts
 * Update paths here when connecting to your deployed backend.
 */
export const API_ENDPOINTS = {
  EVENTS: '/events',
  EVENT_BY_ID: (id) => `/events/${encodeURIComponent(id)}`,
  CATEGORIES: '/categories',
  VENUES: '/venues',
  BOOKINGS: '/bookings',
  BOOKING_BY_ID: (id) => `/bookings/${encodeURIComponent(id)}`,
  BOOKING_CANCEL: (id) => `/bookings/${encodeURIComponent(id)}/cancel`,
  USER_PROFILE: '/users/profile',
  USER_SAVED_EVENTS: '/users/saved-events',
  AUTH_LOGIN: '/auth/login',
  AUTH_REGISTER: '/auth/register',
  AUTH_FORGOT_PASSWORD: '/auth/forgot-password',
};

export const STORAGE_KEYS = {
  AUTH_USER: 'vybe_mock_user',
  AUTH_TOKEN: 'vybe_auth_token',
  REGISTERED_USERS: 'vybe_registered_users',
  BOOKINGS: 'vybe_mock_bookings',
  SAVED_EVENTS: 'vybe_saved_events',
};

export function simulateNetworkDelay(ms = API_CONFIG.simulatedLatencyMs) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
