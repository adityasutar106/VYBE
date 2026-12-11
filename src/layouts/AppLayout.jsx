import { useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Compass,
  Grid2X2,
  CalendarCheck,
  Ticket,
  Heart,
  User,
  LogOut,
  Menu,
  X,
  Search,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { BrandLogo } from '../components/UI/BrandLogo';
import { SmartImage } from '../components/UI/SmartImage';
import { useAuth } from '../context/AuthContext';
import { useAppData } from '../context/AppDataContext';
import { EASE_EDITORIAL } from '../utils/motion';

const APP_NAV_ITEMS = [
  { label: 'Dashboard', to: '/app', icon: LayoutDashboard, end: true },
  { label: 'Discover Events', to: '/app/discover', icon: Compass },
  { label: 'Categories', to: '/app/discover?view=categories', icon: Grid2X2 },
  { label: 'My Bookings', to: '/app/my-bookings', icon: CalendarCheck },
  { label: 'My Tickets', to: '/app/tickets', icon: Ticket },
  { label: 'Saved Events', to: '/app/saved-events', icon: Heart },
  { label: 'Profile', to: '/app/profile', icon: User },
];

export function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [quickQuery, setQuickQuery] = useState('');
  const { user, logout } = useAuth();
  const { savedEventIds, bookings, showToast } = useAppData();
  const navigate = useNavigate();
  const location = useLocation();

  const upcomingCount = bookings.filter((b) => b.bookingStatus === 'Upcoming').length;

  const handleLogout = () => {
    logout();
    showToast('Signed out of VYBE', 'info');
    navigate('/');
  };

  const handleQuickSearch = (e) => {
    e.preventDefault();
    const q = quickQuery.trim();
    navigate(q ? `/app/discover?q=${encodeURIComponent(q)}` : '/app/discover');
    setQuickQuery('');
  };

  const renderNavLinks = (onItemClick, groupId = 'desktop-sidebar-nav') => (
    <LayoutGroup id={groupId}>
      <nav aria-label="Application Sidebar" className="space-y-1.5">
        {APP_NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const badge =
            item.label === 'Saved Events'
              ? savedEventIds.length
              : item.label === 'My Bookings'
              ? upcomingCount
              : null;

          return (
            <NavLink
              key={item.label}
              to={item.to}
              end={item.end}
              onClick={onItemClick}
              className={({ isActive }) => {
                const active =
                  item.to.includes('?view=categories')
                    ? location.search.includes('view=categories')
                    : item.to === '/app/discover'
                    ? isActive && !location.search.includes('view=categories')
                    : isActive;
                return `relative flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson ${
                  active
                    ? 'text-white font-semibold'
                    : 'text-ink-secondary hover:text-white hover:bg-surface-elevated/80'
                }`;
              }}
            >
              {({ isActive }) => {
                const active =
                  item.to.includes('?view=categories')
                    ? location.search.includes('view=categories')
                    : item.to === '/app/discover'
                    ? isActive && !location.search.includes('view=categories')
                    : isActive;

                return (
                  <>
                    {active && (
                      <motion.span
                        layoutId={`${groupId}-active-bg`}
                        transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                        className="absolute inset-0 rounded-xl bg-burgundy border-l-4 border-crimson -z-10"
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-3">
                      <Icon className="w-4 h-4 shrink-0" />
                      <span>{item.label}</span>
                    </span>
                    {badge !== null && badge > 0 && (
                      <span className="relative z-10 px-2 py-0.5 rounded-full text-[11px] font-mono bg-black/25 text-white">
                        {badge}
                      </span>
                    )}
                  </>
                );
              }}
            </NavLink>
          );
        })}
      </nav>
    </LayoutGroup>
  );

  return (
    <div className="min-h-screen bg-charcoal text-white flex">
      {/* Desktop Sidebar — Deep Charcoal */}
      <aside className="hidden lg:flex lg:w-64 flex-col fixed inset-y-0 left-0 bg-charcoal-deep border-r border-edge z-30">
        <div className="px-6 py-6 border-b border-edge">
          <BrandLogo to="/app" showTagline />
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-6 space-y-8">
          <div>
            <p className="px-3.5 mb-2.5 text-[10px] font-mono uppercase tracking-[0.2em] text-ink-muted">
              Member Workspace
            </p>
            {renderNavLinks()}
          </div>

          <div className="mx-1 p-4 rounded-2xl bg-surface-elevated border border-edge space-y-3">
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-burgundy text-white text-[10px] font-mono uppercase tracking-wider border border-crimson/50">
              Quick Action
            </span>
            <p className="text-sm font-display font-semibold text-white leading-snug">
              Ready for your next live experience?
            </p>
            <Link
              to="/app/booking"
              className="group vybe-btn-interactive w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-xl bg-crimson hover:bg-crimson-hover text-white text-xs font-semibold"
            >
              <span>Fast Ticket Checkout</span>
              <ChevronRight className="w-3.5 h-3.5 vybe-arrow-r" />
            </Link>
          </div>
        </div>

        <div className="p-4 border-t border-edge space-y-2">
          <Link
            to="/"
            className="flex items-center justify-between px-3.5 py-2 rounded-xl text-xs text-ink-secondary hover:text-white hover:bg-white/10 transition-colors"
          >
            <span>View Public Site</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-crimson-bright hover:bg-crimson/20 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.25 }}
              className="relative w-72 max-w-[85vw] h-full bg-charcoal-deep border-r border-edge flex flex-col"
            >
              <div className="px-5 py-5 border-b border-white/10 flex items-center justify-between">
                <BrandLogo to="/app" />
                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  aria-label="Close sidebar"
                  className="p-1.5 rounded-lg text-ink-secondary hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-4">
                {renderNavLinks(() => setSidebarOpen(false), 'mobile-sidebar-nav')}
              </div>
              <div className="p-4 border-t border-white/10 space-y-2">
                <Link
                  to="/"
                  onClick={() => setSidebarOpen(false)}
                  className="flex items-center justify-between px-3.5 py-2 rounded-xl text-xs text-ink-secondary hover:text-white"
                >
                  <span>View Public Site</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-crimson-bright hover:bg-crimson/20"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Main Content Column */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        {/* Top App Bar */}
        <header className="sticky top-0 z-20 bg-surface/95 backdrop-blur-md border-b border-edge px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation sidebar"
              className="lg:hidden p-2 rounded-lg border border-white/20 text-white hover:bg-white/10"
            >
              <Menu className="w-5 h-5" />
            </button>

            <form onSubmit={handleQuickSearch} className="relative flex-1 max-w-md hidden sm:block">
              <Search className="w-4 h-4 text-ink-secondary absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={quickQuery}
                onChange={(e) => setQuickQuery(e.target.value)}
                placeholder="Jump to concerts, summits, cities..."
                aria-label="Quick event search"
                className="w-full pl-10 pr-4 py-2 rounded-full bg-charcoal/80 border border-white/15 text-sm text-white placeholder:text-ink-muted focus:outline-none focus:border-crimson transition-colors"
              />
            </form>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/app/tickets"
              className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-crimson hover:bg-crimson-hover text-xs font-semibold text-white transition-colors"
            >
              <Ticket className="w-3.5 h-3.5" />
              <span>My Tickets</span>
            </Link>

            <Link
              to="/app/profile"
              className="inline-flex items-center gap-2.5 pl-1.5 pr-3 py-1 rounded-full bg-charcoal/80 border border-white/15 hover:border-crimson transition-colors"
            >
              <SmartImage
                src={user?.avatar}
                alt={user?.fullName || 'User avatar'}
                className="w-7 h-7 rounded-full"
              />
              <span className="text-xs font-medium text-white max-w-[120px] truncate">
                {user?.fullName || 'Member'}
              </span>
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <Outlet />
          </motion.div>
        </main>
      </div>
    </div>
  );
}
