import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { AuthProvider } from './context/AuthContext';
import { AppDataProvider } from './context/AppDataContext';
import { ProtectedRoute } from './components/RouteGuards/ProtectedRoute';
import { PublicOnlyRoute } from './components/RouteGuards/PublicOnlyRoute';
import { ToastContainer } from './components/UI/ToastContainer';
import { ErrorBoundary } from './components/UI/ErrorBoundary';

import { PublicLayout } from './layouts/PublicLayout';
import { AppLayout } from './layouts/AppLayout';

import { HomePage } from './pages/Home/HomePage';
import { AboutPage } from './pages/About/AboutPage';
import { ContactPage } from './pages/Contact/ContactPage';
import { LoginPage } from './pages/Login/LoginPage';
import { RegisterPage } from './pages/Register/RegisterPage';
import { ForgotPasswordPage } from './pages/ForgotPassword/ForgotPasswordPage';
import { NotFoundPage } from './pages/NotFound/NotFoundPage';

// Lazy-loaded private platform routes for optimal code splitting
const DashboardPage = lazy(() =>
  import('./pages/Dashboard/DashboardPage').then((m) => ({ default: m.DashboardPage }))
);
const DiscoverPage = lazy(() =>
  import('./pages/Discover/DiscoverPage').then((m) => ({ default: m.DiscoverPage }))
);
const EventDetailsPage = lazy(() =>
  import('./pages/EventDetails/EventDetailsPage').then((m) => ({ default: m.EventDetailsPage }))
);
const BookingPage = lazy(() =>
  import('./pages/Booking/BookingPage').then((m) => ({ default: m.BookingPage }))
);
const MyBookingsPage = lazy(() =>
  import('./pages/MyBookings/MyBookingsPage').then((m) => ({ default: m.MyBookingsPage }))
);
const TicketsPage = lazy(() =>
  import('./pages/Tickets/TicketsPage').then((m) => ({ default: m.TicketsPage }))
);
const SavedEventsPage = lazy(() =>
  import('./pages/SavedEvents/SavedEventsPage').then((m) => ({ default: m.SavedEventsPage }))
);
const ProfilePage = lazy(() =>
  import('./pages/Profile/ProfilePage').then((m) => ({ default: m.ProfilePage }))
);

function RouteFallback() {
  return (
    <div className="min-h-[50vh] flex items-center justify-center">
      <div className="flex items-center gap-3 text-sm font-mono text-ink-secondary">
        <span className="w-2.5 h-2.5 rounded-full bg-crimson animate-pulse" />
        <span>Loading view...</span>
      </div>
    </div>
  );
}

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <AuthProvider>
          <AppDataProvider>
            <BrowserRouter>
              <ScrollToTop />
              <Suspense fallback={<RouteFallback />}>
                <Routes>
                  {/* LAYER 1: PUBLIC WEBSITE */}
                  <Route element={<PublicLayout />}>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/contact" element={<ContactPage />} />
                    <Route
                      path="/login"
                      element={
                        <PublicOnlyRoute>
                          <LoginPage />
                        </PublicOnlyRoute>
                      }
                    />
                    <Route
                      path="/register"
                      element={
                        <PublicOnlyRoute>
                          <RegisterPage />
                        </PublicOnlyRoute>
                      }
                    />
                    <Route path="/forgot-password" element={<ForgotPasswordPage />} />
                  </Route>

                  {/* LAYER 2: PRIVATE EVENT PLATFORM */}
                  <Route
                    path="/app"
                    element={
                      <ProtectedRoute>
                        <AppLayout />
                      </ProtectedRoute>
                    }
                  >
                    <Route index element={<DashboardPage />} />
                    <Route path="discover" element={<DiscoverPage />} />
                    <Route path="events/:id" element={<EventDetailsPage />} />
                    <Route path="booking" element={<BookingPage />} />
                    <Route path="my-bookings" element={<MyBookingsPage />} />
                    <Route path="tickets" element={<TicketsPage />} />
                    <Route path="saved-events" element={<SavedEventsPage />} />
                    <Route path="profile" element={<ProfilePage />} />
                  </Route>

                  {/* Fallback 404 */}
                  <Route element={<PublicLayout />}>
                    <Route path="*" element={<NotFoundPage />} />
                  </Route>
                </Routes>
              </Suspense>
              <ToastContainer />
            </BrowserRouter>
          </AppDataProvider>
        </AuthProvider>
      </MotionConfig>
    </ErrorBoundary>
  );
}
