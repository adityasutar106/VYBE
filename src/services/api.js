/**
 * VYBE API Client & Proposed Backend Contract Registry
 *
 * NOTE: VYBE currently runs in frontend-only mock mode using local data and browser storage.
 * No live MySQL backend is connected yet. When the backend is ready, set VITE_API_BASE_URL
 * and toggle USE_MOCK_DATA to false inside individual services.
 */

export const API_CONFIG = {
  baseUrl: import.meta.env.VITE_API_BASE_URL || '/api',
  useMockData: true,
  simulatedLatencyMs: 220,
};

/**
 * Proposed REST endpoints mapped to our relational MySQL schema entities:
 * - Event Categories, Event Venues, Event Details, Event Customers,
 * - Event Bookings, Event Payments, Event Tickets, Event Feedback,
 * - Event Staff / Vendors / Sponsors & Assignments.
 */
export const API_ENDPOINTS = {
  EVENTS: '/api/events',
  EVENT_BY_ID: (id) => `/api/events/${id}`,
  CATEGORIES: '/api/categories',
  VENUES: '/api/venues',
  BOOKINGS: '/api/bookings',
  BOOKING_BY_ID: (id) => `/api/bookings/${id}`,
  USER_PROFILE: '/api/users/profile',
  AUTH_LOGIN: '/api/auth/login',
  AUTH_REGISTER: '/api/auth/register',
};

export function simulateNetworkDelay(ms = API_CONFIG.simulatedLatencyMs) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function apiRequest(endpoint, options = {}) {
  const url = `${API_CONFIG.baseUrl.replace(/\/api$/, '')}${endpoint}`;
  const token = localStorage.getItem('vybe_auth_token');

  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({}));
    throw new Error(errorBody.message || `Request failed with status ${response.status}`);
  }

  return response.json();
}
