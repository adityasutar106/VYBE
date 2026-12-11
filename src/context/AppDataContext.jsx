import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { bookingService } from '../services/bookingService';
import { userService } from '../services/userService';
import { EVENTS } from '../data/events';

const AppDataContext = createContext(null);

export function AppDataProvider({ children }) {
  const [bookings, setBookings] = useState([]);
  const [bookingsLoading, setBookingsLoading] = useState(true);
  const [savedEventIds, setSavedEventIds] = useState(() => userService.getSavedEventIds());
  const [bookingDraft, setBookingDraft] = useState({
    eventId: EVENTS[0].id,
    tierId: EVENTS[0].ticketTiers[0].id,
    quantity: 1,
  });
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    let mounted = true;
    bookingService.getBookings().then((data) => {
      if (mounted) {
        setBookings(data);
        setBookingsLoading(false);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  const showToast = useCallback((message, type = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toggleSavedEvent = useCallback(
    (eventId, eventTitle) => {
      const { savedIds, isSaved } = userService.toggleSavedEvent(eventId);
      setSavedEventIds(savedIds);
      showToast(
        isSaved
          ? `Saved ${eventTitle || 'event'} to your collection`
          : `Removed ${eventTitle || 'event'} from saved`,
        isSaved ? 'success' : 'info'
      );
      return isSaved;
    },
    [showToast]
  );

  const isEventSaved = useCallback(
    (eventId) => savedEventIds.includes(eventId),
    [savedEventIds]
  );

  const createBooking = useCallback(
    async (payload) => {
      const created = await bookingService.createBooking(payload);
      setBookings((prev) => [created, ...prev]);
      showToast(`Booking ${created.id} confirmed!`);
      return created;
    },
    [showToast]
  );

  const cancelBooking = useCallback(
    async (bookingId) => {
      const updated = await bookingService.cancelBooking(bookingId);
      setBookings(updated);
      showToast(`Booking ${bookingId} cancelled`, 'info');
    },
    [showToast]
  );

  return (
    <AppDataContext.Provider
      value={{
        bookings,
        bookingsLoading,
        savedEventIds,
        toggleSavedEvent,
        isEventSaved,
        bookingDraft,
        setBookingDraft,
        createBooking,
        cancelBooking,
        toasts,
        showToast,
        dismissToast,
      }}
    >
      {children}
    </AppDataContext.Provider>
  );
}

export function useAppData() {
  const context = useContext(AppDataContext);
  if (!context) {
    throw new Error('useAppData must be used within an AppDataProvider');
  }
  return context;
}
