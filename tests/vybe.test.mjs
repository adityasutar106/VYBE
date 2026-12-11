import test from 'node:test';
import assert from 'node:assert/strict';

import { API_CONFIG, API_ENDPOINTS } from '../src/config/api.js';
import { ApiError } from '../src/services/apiClient.js';
import { eventService } from '../src/services/eventService.js';
import { categoryService } from '../src/services/categoryService.js';
import { formatPrice, generateBookingId, generateTicketCode } from '../src/utils/formatters.js';

test('API_CONFIG and API_ENDPOINTS are centralized and safe', () => {
  assert.ok(API_CONFIG.baseUrl.length > 0);
  assert.equal(typeof API_CONFIG.enableSeedData, 'boolean');
  assert.equal(API_ENDPOINTS.EVENTS, '/events');
  assert.equal(API_ENDPOINTS.EVENT_BY_ID('evt-01'), '/events/evt-01');
  assert.equal(API_ENDPOINTS.BOOKINGS, '/bookings');
  assert.equal(API_ENDPOINTS.AUTH_LOGIN, '/auth/login');
});

test('Mode A (Seed Enabled): eventService filters and sorts seed data accurately', async () => {
  const all = await eventService.getEvents({}, { seedOverride: true });
  assert.equal(all.length, 14);

  const musicEvents = await eventService.getEvents({ category: 'Music' }, { seedOverride: true });
  assert.ok(musicEvents.length >= 2);
  assert.ok(musicEvents.every((ev) => ev.category === 'Music'));

  const indie = await eventService.getEvents({ query: 'Indie' }, { seedOverride: true });
  assert.equal(indie.length, 1);
  assert.equal(indie[0].id, 'evt-03');

  const single = await eventService.getEventById('evt-01', { seedOverride: true });
  assert.equal(single.title, 'Electric Nights Music Festival');
});

test('Mode A (Seed Enabled): categoryService returns 8 categories', async () => {
  const cats = await categoryService.getCategories({ seedOverride: true });
  assert.equal(cats.length, 8);
});

test('Mode B (Seed Disabled): returns empty array from empty backend without leaking seed data', async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () =>
    new Response(JSON.stringify([]), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });

  try {
    const events = await eventService.getEvents({}, { seedOverride: false });
    assert.deepEqual(events, []);

    const categories = await categoryService.getCategories({ seedOverride: false });
    assert.deepEqual(categories, []);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('Mode B (Seed Disabled): surfaces ApiError on backend failure', async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () =>
    new Response(JSON.stringify({ message: 'Database unavailable' }), {
      status: 503,
      headers: { 'Content-Type': 'application/json' },
    });

  try {
    await assert.rejects(
      () => eventService.getEvents({}, { seedOverride: false }),
      (err) => err instanceof ApiError && err.status === 503 && err.message === 'Database unavailable'
    );
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('Formatters format prices and generate deterministic IDs cleanly', () => {
  assert.equal(formatPrice(0), 'Free');
  assert.match(formatPrice(2499), /2,499/);
  const bookingId = generateBookingId();
  assert.match(bookingId, /^VYB-2026-\d{4}$/);
  assert.equal(generateTicketCode(bookingId, 2), `${bookingId}-T02`);
});
