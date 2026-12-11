import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { bookingService } from '../services/bookingService';
import { userService } from '../services/userService';
import { eventService } from '../services/eventService';
import { categoryService } from '../services/categoryService';
import { API_CONFIG } from '../config/api';

const AppDataContext = createContext(null);

export function AppDataProvider({ children }) {
  const [events, setEvents] = useState([]);
  const [eventsLoading, setEventsLoading] = useState(true);
  const [eventsError, setEventsError] = useState('');

  const [categories, setCategories] = useState([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);

  const [bookings, setBookings] = useState([]);
  const [bookingsLoading, setBookingsLoading] = useState(true);
  const [bookingsError, setBookingsError] = useState('');

  const [savedEventIds, setSavedEventIds] = useState(() => userService.getSavedEventIds());
  const [bookingDraft, setBookingDraft] = useState({
    eventId: '',
    tierId: '',
    quantity: 1,
  });
  const [toasts, setToasts] = useState([]);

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

  const loadEvents = useCallback(async () => {
    setEventsLoading(true);
    setEventsError('');
    try {
      const data = await eventService.getEvents();
      setEvents(data);
      if (data.length > 0) {
        setBookingDraft((prev) =>
          prev.eventId
            ? prev
            : {
                eventId: data[0].id,
                tierId: data[0].ticketTiers?.[0]?.id || '',
                quantity: 1,
              }
        );
      }
    } catch (err) {
      setEvents([]);
      setEventsError(err.message || 'Unable to load events from the server.');
    } finally {
      setEventsLoading(false);
    }
  }, []);

  const loadCategories = useCallback(async () => {
    setCategoriesLoading(true);
    try {
      const data = await categoryService.getCategories();
      setCategories(data);
    } catch {
      setCategories([]);
    } finally {
      setCategoriesLoading(false);
    }
  }, []);

  const loadBookings = useCallback(async () => {
    setBookingsLoading(true);
    setBookingsError('');
    try {
      const data = await bookingService.getBookings();
      setBookings(data);
    } catch (err) {
      setBookings([]);
      setBookingsError(err.message || 'Unable to load bookings.');
    } finally {
      setBookingsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadEvents();
    loadCategories();
    loadBookings();
    if (!API_CONFIG.enableSeedData) {
      userService
        .fetchSavedEventIds()
        .then((ids) => setSavedEventIds(ids))
        .catch(() => setSavedEventIds([]));
    }
  }, [loadEvents, loadCategories, loadBookings]);

  const toggleSavedEvent = useCallback(
    async (eventId, eventTitle) => {
      try {
        const { savedIds, isSaved } = await userService.toggleSavedEvent(eventId);
        setSavedEventIds(savedIds);
        showToast(
          isSaved
            ? `Saved ${eventTitle || 'event'} to your collection`
            : `Removed ${eventTitle || 'event'} from saved`,
          isSaved ? 'success' : 'info'
        );
        return isSaved;
      } catch (err) {
        showToast(err.message || 'Could not update saved events', 'info');
        return false;
      }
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
        isSeedMode: API_CONFIG.enableSeedData,
        events,
        eventsLoading,
        eventsError,
        retryLoadEvents: loadEvents,
        categories,
        categoriesLoading,
        bookings,
        bookingsLoading,
        bookingsError,
        retryLoadBookings: loadBookings,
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
