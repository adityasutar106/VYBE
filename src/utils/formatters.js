/**
 * Format currency in INR (₹) cleanly for Indian & global event pricing.
 */
export function formatPrice(amount) {
  if (amount === 0) return 'Free';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Format ISO date string into clean editorial format e.g. "18 Apr 2026"
 */
export function formatDate(dateStr, options = {}) {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    ...options,
  }).format(date);
}

/**
 * Format short day/month badge e.g. { day: "18", month: "APR" }
 */
export function getDateBadge(dateStr) {
  const date = new Date(dateStr);
  return {
    day: new Intl.DateTimeFormat('en-IN', { day: '2-digit' }).format(date),
    month: new Intl.DateTimeFormat('en-IN', { month: 'short' }).format(date).toUpperCase(),
    weekday: new Intl.DateTimeFormat('en-IN', { weekday: 'short' }).format(date).toUpperCase(),
  };
}

/**
 * Generate a deterministic-looking mock Booking ID (e.g., VYB-2026-8492)
 */
export function generateBookingId() {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `VYB-2026-${randomDigits}`;
}

/**
 * Generate a mock Ticket Pass reference code (non-entry visual identifier)
 */
export function generateTicketCode(bookingId, index = 1) {
  const suffix = String(index).padStart(2, '0');
  return `${bookingId}-T${suffix}`;
}
