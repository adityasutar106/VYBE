import { EVENTS } from '../data/events';
import { generateBookingId, generateTicketCode } from '../utils/formatters';
import { API_ENDPOINTS, simulateNetworkDelay } from './api';

const BOOKINGS_STORAGE_KEY = 'vybe_mock_bookings';

const DEFAULT_MOCK_BOOKINGS = [
  {
    id: 'VYB-2026-4812',
    eventId: 'evt-01',
    eventTitle: EVENTS[0].title,
    eventCategory: EVENTS[0].category,
    eventDate: EVENTS[0].date,
    eventTime: EVENTS[0].time,
    venue: EVENTS[0].venue,
    location: EVENTS[0].location,
    image: EVENTS[0].image,
    tierId: 'tier-en-vip',
    tierName: 'VIP Deck Pass',
    quantity: 2,
    unitPrice: 5499,
    subtotal: 10998,
    serviceFee: 660,
    totalAmount: 11658,
    customerName: 'Aditya Sharma',
    customerEmail: 'aditya@vybe.demo',
    customerPhone: '+91 98204 51120',
    bookingDate: '2026-12-02T14:22:00Z',
    paymentStatus: 'Simulated Paid',
    bookingStatus: 'Upcoming',
    ticketCodes: ['VYB-2026-4812-T01', 'VYB-2026-4812-T02'],
  },
  {
    id: 'VYB-2026-3109',
    eventId: 'evt-02',
    eventTitle: EVENTS[1].title,
    eventCategory: EVENTS[1].category,
    eventDate: EVENTS[1].date,
    eventTime: EVENTS[1].time,
    venue: EVENTS[1].venue,
    location: EVENTS[1].location,
    image: EVENTS[1].image,
    tierId: 'tier-mts-std',
    tierName: 'Builder Pass',
    quantity: 1,
    unitPrice: 1999,
    subtotal: 1999,
    serviceFee: 120,
    totalAmount: 2119,
    customerName: 'Aditya Sharma',
    customerEmail: 'aditya@vybe.demo',
    customerPhone: '+91 98204 51120',
    bookingDate: '2026-11-28T09:10:00Z',
    paymentStatus: 'Simulated Paid',
    bookingStatus: 'Upcoming',
    ticketCodes: ['VYB-2026-3109-T01'],
  },
  {
    id: 'VYB-2026-1940',
    eventId: 'evt-05',
    eventTitle: EVENTS[4].title,
    eventCategory: EVENTS[4].category,
    eventDate: '2026-11-12',
    eventTime: EVENTS[4].time,
    venue: EVENTS[4].venue,
    location: EVENTS[4].location,
    image: EVENTS[4].image,
    tierId: 'tier-uae-night',
    tierName: 'After-Hours Nocturne',
    quantity: 2,
    unitPrice: 1499,
    subtotal: 2998,
    serviceFee: 180,
    totalAmount: 3178,
    customerName: 'Aditya Sharma',
    customerEmail: 'aditya@vybe.demo',
    customerPhone: '+91 98204 51120',
    bookingDate: '2026-11-01T18:45:00Z',
    paymentStatus: 'Simulated Paid',
    bookingStatus: 'Completed',
    ticketCodes: ['VYB-2026-1940-T01', 'VYB-2026-1940-T02'],
  },
  {
    id: 'VYB-2026-1104',
    eventId: 'evt-07',
    eventTitle: EVENTS[6].title,
    eventCategory: EVENTS[6].category,
    eventDate: '2026-11-04',
    eventTime: EVENTS[6].time,
    venue: EVENTS[6].venue,
    location: EVENTS[6].location,
    image: EVENTS[6].image,
    tierId: 'tier-sfm-pass',
    tierName: 'Member Invite Pass',
    quantity: 1,
    unitPrice: 999,
    subtotal: 999,
    serviceFee: 60,
    totalAmount: 1059,
    customerName: 'Aditya Sharma',
    customerEmail: 'aditya@vybe.demo',
    customerPhone: '+91 98204 51120',
    bookingDate: '2026-10-25T11:30:00Z',
    paymentStatus: 'Simulated Refunded',
    bookingStatus: 'Cancelled',
    ticketCodes: ['VYB-2026-1104-T01'],
  },
];

function readBookingsFromStorage() {
  try {
    const raw = localStorage.getItem(BOOKINGS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(DEFAULT_MOCK_BOOKINGS));
      return DEFAULT_MOCK_BOOKINGS;
    }
    return JSON.parse(raw);
  } catch {
    return DEFAULT_MOCK_BOOKINGS;
  }
}

function writeBookingsToStorage(bookings) {
  localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(bookings));
}

/**
 * Booking Service — Proposed contracts:
 *   POST /api/bookings
 *   GET /api/bookings/:id
 */
export const bookingService = {
  async getBookings() {
    await simulateNetworkDelay(100);
    return readBookingsFromStorage();
  },

  async getBookingById(id) {
    void API_ENDPOINTS.BOOKING_BY_ID(id);
    await simulateNetworkDelay(80);
    const list = readBookingsFromStorage();
    return list.find((b) => b.id === id) || null;
  },

  async createBooking(payload) {
    void API_ENDPOINTS.BOOKINGS;
    await simulateNetworkDelay(350);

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

  async cancelBooking(bookingId) {
    await simulateNetworkDelay(200);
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
