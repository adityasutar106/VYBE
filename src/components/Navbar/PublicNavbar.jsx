import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { BrandLogo } from '../UI/BrandLogo';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import { useAuth } from '../../context/AuthContext';
import { DURATION_FAST, EASE_EDITORIAL } from '../../utils/motion';

export function PublicNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const scrollY = useScrollPosition();
  const scrolled = scrollY > 20;
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  const handleEventsClick = (e) => {
    e.preventDefault();
    setMobileOpen(false);
    if (isAuthenticated) {
      navigate('/app/discover');
      return;
    }
    if (location.pathname !== '/') {
      navigate('/#events-preview');
      setTimeout(() => {
        document.getElementById('events-preview')?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      navigate('/#events-preview', { replace: true });
      document.getElementById('events-preview')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const isEventsActive = location.pathname === '/' && location.hash === '#events-preview';
  const navLinks = [
    { type: 'route', label: 'Home', to: '/', end: true, activeOverride: location.pathname === '/' && !isEventsActive },
    { type: 'events', label: 'Events', activeOverride: isEventsActive },
    { type: 'route', label: 'About', to: '/about' },
    { type: 'route', label: 'Contact', to: '/contact' },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 py-3.5 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 border-b ${
        scrolled
          ? 'bg-[#171315]/96 backdrop-blur-md border-crimson/60 shadow-[0_8px_24px_rgba(0,0,0,0.4)]'
          : 'bg-[#171315]/75 backdrop-blur-sm border-crimson/25'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <BrandLogo to="/" showWave />

        <LayoutGroup id="public-navbar-links">
          <nav aria-label="Public Navigation" className="hidden md:flex items-center gap-2 lg:gap-4">
            {navLinks.map((item) => {
              if (item.type === 'events') {
                return (
                  <a
                    key={item.label}
                    href={isAuthenticated ? '/app/discover' : '/#events-preview'}
                    onClick={handleEventsClick}
                    className={`relative px-3.5 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson ${
                      item.activeOverride
                        ? 'text-white'
                        : 'text-white/80 hover:text-white hover:bg-white/[0.07]'
                    }`}
                  >
                    {item.activeOverride && (
                      <motion.span
                        layoutId="public-nav-active-pill"
                        transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                        className="absolute inset-0 rounded-full bg-crimson -z-10"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </a>
                );
              }

              return (
                <NavLink
                  key={item.label}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) => {
                    const active = item.activeOverride !== undefined ? item.activeOverride : isActive;
                    return `relative px-3.5 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson ${
                      active
                        ? 'text-white'
                        : 'text-white/80 hover:text-white hover:bg-white/[0.07]'
                    }`;
                  }}
                >
                  {({ isActive }) => {
                    const active = item.activeOverride !== undefined ? item.activeOverride : isActive;
                    return (
                      <>
                        {active && (
                          <motion.span
                            layoutId="public-nav-active-pill"
                            transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                            className="absolute inset-0 rounded-full bg-crimson -z-10"
                          />
                        )}
                        <span className="relative z-10">{item.label}</span>
                      </>
                    );
                  }}
                </NavLink>
              );
            })}
          </nav>
        </LayoutGroup>

        <div className="hidden md:flex items-center gap-3 shrink-0">
          {isAuthenticated ? (
            <Link
              to="/app"
              className="group vybe-btn-interactive inline-flex items-center gap-2 px-5 py-2 rounded-full bg-crimson text-white text-sm font-semibold hover:bg-crimson-hover"
            >
              <span>Open Platform</span>
              <ArrowUpRight className="w-4 h-4 vybe-arrow-tr" />
            </Link>
          ) : (
            <>
              <Link
                to="/login"
                className="vybe-btn-interactive px-4 py-2 rounded-full text-sm font-medium text-white/85 hover:text-white hover:bg-white/10"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="group vybe-btn-interactive inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-crimson text-white text-sm font-semibold hover:bg-crimson-hover"
              >
                <span>Register</span>
                <ArrowUpRight className="w-4 h-4 vybe-arrow-tr" />
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="vybe-btn-interactive md:hidden p-2 rounded-lg border border-edge text-white hover:bg-white/10"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: DURATION_FAST, ease: EASE_EDITORIAL }}
            className="md:hidden overflow-hidden bg-[#171315] border-t border-edge"
          >
            <div className="px-4 py-5 flex flex-col gap-2">
              {[
                { type: 'route', label: 'Home', to: '/', end: true },
                { type: 'events', label: 'Events' },
                { type: 'route', label: 'About', to: '/about' },
                { type: 'route', label: 'Contact', to: '/contact' },
              ].map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2, delay: idx * 0.04, ease: EASE_EDITORIAL }}
                >
                  {item.type === 'events' ? (
                    <a
                      href={isAuthenticated ? '/app/discover' : '/#events-preview'}
                      onClick={handleEventsClick}
                      className="block text-base font-medium text-white/90 hover:text-white py-2 px-3 rounded-xl hover:bg-white/5 transition-colors"
                    >
                      Events
                    </a>
                  ) : (
                    <NavLink
                      to={item.to}
                      end={item.end}
                      className={({ isActive }) =>
                        `block text-base font-medium py-2 px-3 rounded-xl transition-colors ${
                          isActive
                            ? 'bg-crimson text-white'
                            : 'text-white/90 hover:text-white hover:bg-white/5'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  )}
                </motion.div>
              ))}
              <div className="pt-3 mt-1 border-t border-edge flex flex-col gap-2.5">
                {isAuthenticated ? (
                  <Link
                    to="/app"
                    className="vybe-btn-interactive w-full text-center py-3 rounded-full bg-crimson hover:bg-crimson-hover text-white font-semibold text-sm"
                  >
                    Open Platform
                  </Link>
                ) : (
                  <>
                    <Link
                      to="/login"
                      className="vybe-btn-interactive w-full text-center py-3 rounded-full border border-edge hover:bg-white/5 text-white font-medium text-sm"
                    >
                      Login
                    </Link>
                    <Link
                      to="/register"
                      className="vybe-btn-interactive w-full text-center py-3 rounded-full bg-crimson hover:bg-crimson-hover text-white font-semibold text-sm"
                    >
                      Register
                    </Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
