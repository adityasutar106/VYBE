import { SEED_BOOKINGS } from '../data/seedBookings.js';
import { generateBookingId, generateTicketCode } from '../utils/formatters.js';
import {
  API_CONFIG,
  API_ENDPOINTS,
  STORAGE_KEYS,
  simulateNetworkDelay,
} from '../config/api.js';
import { apiClient } from './apiClient.js';

function readBookingsFromStorage() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.BOOKINGS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(SEED_BOOKINGS));
      return SEED_BOOKINGS;
    }
    return JSON.parse(raw);
  } catch {
    return SEED_BOOKINGS;
  }
}

function writeBookingsToStorage(bookings) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(bookings));
}

/**
 * Booking Service
 * Mode A: Local simulated bookings persisted in browser storage
 * Mode B: Live REST calls to GET/POST /bookings and PATCH /bookings/:id/cancel
 */
export const bookingService = {
  async getBookings({ seedOverride } = {}) {
    const useSeed = seedOverride ?? API_CONFIG.enableSeedData;

    if (!useSeed) {
      const data = await apiClient.get(API_ENDPOINTS.BOOKINGS);
      return Array.isArray(data) ? data : data?.bookings || [];
    }

    await simulateNetworkDelay(90);
    return readBookingsFromStorage();
  },

  async getBookingById(id, { seedOverride } = {}) {
    const useSeed = seedOverride ?? API_CONFIG.enableSeedData;

    if (!useSeed) {
      const data = await apiClient.get(API_ENDPOINTS.BOOKING_BY_ID(id));
      return data?.booking || data || null;
    }

    await simulateNetworkDelay(70);
    const list = readBookingsFromStorage();
    return list.find((b) => b.id === id) || null;
  },

  async createBooking(payload, { seedOverride } = {}) {
    const useSeed = seedOverride ?? API_CONFIG.enableSeedData;

    if (!useSeed) {
      const data = await apiClient.post(API_ENDPOINTS.BOOKINGS, {
        eventId: payload.event.id,
        tierId: payload.tier.id,
        quantity: payload.quantity,
        customerName: payload.customerName,
        customerEmail: payload.customerEmail,
        customerPhone: payload.customerPhone,
      });
      return data?.booking || data;
    }

    await simulateNetworkDelay(280);

    const bookingId = generateBookingId();
    const ticketCodes = Array.from({ length: payload.quantity }, (_, i) =>
      generateTicketCode(bookingId, i + 1)
    );

    const newBooking = {
      id: bookingId,
      eventId: payload.event.id,
      eventTitle: payload.event.title,
      eventCategory: payload.event.category,
      eventDate: payload.event.date,
      eventTime: payload.event.time,
      venue: payload.event.venue,
      location: payload.event.location,
      image: payload.event.image,
      tierId: payload.tier.id,
      tierName: payload.tier.name,
      quantity: payload.quantity,
      unitPrice: payload.tier.price,
      subtotal: payload.subtotal,
      serviceFee: payload.serviceFee,
      totalAmount: payload.totalAmount,
      customerName: payload.customerName,
      customerEmail: payload.customerEmail,
      customerPhone: payload.customerPhone,
      bookingDate: new Date().toISOString(),
      paymentStatus: 'Simulated Paid',
      bookingStatus: 'Upcoming',
      ticketCodes,
    };

    const existing = readBookingsFromStorage();
    const updated = [newBooking, ...existing];
    writeBookingsToStorage(updated);
    return newBooking;
  },

  async cancelBooking(bookingId, { seedOverride } = {}) {
    const useSeed = seedOverride ?? API_CONFIG.enableSeedData;

    if (!useSeed) {
      await apiClient.patch(API_ENDPOINTS.BOOKING_CANCEL(bookingId));
      return this.getBookings({ seedOverride: false });
    }

    await simulateNetworkDelay(180);
    const existing = readBookingsFromStorage();
    const updated = existing.map((b) =>
      b.id === bookingId
        ? { ...b, bookingStatus: 'Cancelled', paymentStatus: 'Simulated Refunded' }
        : b
    );
    writeBookingsToStorage(updated);
    return updated;
  },
};
