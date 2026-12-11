import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { AuthProvider } from './context/AuthContext';
import { AppDataProvider } from './context/AppDataContext';
import { ProtectedRoute } from './components/RouteGuards/ProtectedRoute';
import { PublicOnlyRoute } from './components/RouteGuards/PublicOnlyRoute';
import { ToastContainer } from './components/UI/ToastContainer';

import { PublicLayout } from './layouts/PublicLayout';
import { AppLayout } from './layouts/AppLayout';

import { HomePage } from './pages/Home/HomePage';
import { AboutPage } from './pages/About/AboutPage';
import { ContactPage } from './pages/Contact/ContactPage';
import { LoginPage } from './pages/Login/LoginPage';
import { RegisterPage } from './pages/Register/RegisterPage';
import { ForgotPasswordPage } from './pages/ForgotPassword/ForgotPasswordPage';

import { DashboardPage } from './pages/Dashboard/DashboardPage';
import { DiscoverPage } from './pages/Discover/DiscoverPage';
import { EventDetailsPage } from './pages/EventDetails/EventDetailsPage';
import { BookingPage } from './pages/Booking/BookingPage';
import { MyBookingsPage } from './pages/MyBookings/MyBookingsPage';
import { TicketsPage } from './pages/Tickets/TicketsPage';
import { SavedEventsPage } from './pages/SavedEvents/SavedEventsPage';
import { ProfilePage } from './pages/Profile/ProfilePage';
import { NotFoundPage } from './pages/NotFound/NotFoundPage';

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
    <MotionConfig reducedMotion="user">
      <AuthProvider>
        <AppDataProvider>
          <BrowserRouter>
            <ScrollToTop />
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

              {/* Fallback */}
              <Route element={<PublicLayout />}>
                <Route path="*" element={<NotFoundPage />} />
              </Route>
            </Routes>
            <ToastContainer />
          </BrowserRouter>
        </AppDataProvider>
      </AuthProvider>
    </MotionConfig>
  );
}
